"""
Retrieval eval + self-improvement loop for the SECOND-BRAIN version of the
Institutional Memory Agent (Basecamp Lab 1 eval patterns). Twin of the main
version's retrieval_eval.py: same questions, same judge prompt, same metrics,
same composite and loop rules (eval/retrieval/metrics.md), so the numbers compare.

  ground truth : eval/retrieval/questions.json  (18 questions, 59 facts, 11 stale traps)
  graders      : code checks (keyword recall, latency, cost, tool calls) + Opus 5.5 LLM judge
  loop         : one change per config, keep if composite gains >= 0.02 over the best,
                 stop after 3 non-gains in a row or 10 loops

What it measures is RETRIEVAL: the brain is a frozen copy of the PKC bundle after
sessions 1 and 2 (eval/retrieval/brain_seed/). Every question runs in a NEW
session with NO docs mounted and only READ tools, so the agent can only answer
from its second brain. Each run gets its own copy of the seed (brains/retr-<loop>/).

Usage:
  python retrieval_eval_brain.py run eval/retrieval/configs/loop00_baseline.json
  python retrieval_eval_brain.py table
"""
from __future__ import annotations

import json
import os
import shutil
import statistics
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from env_setup import require_api_key  # loads .env

from anthropic import Anthropic
from pydantic import BaseModel

import create_agent_brain
from second_brain.adapter import BRAINS_ROOT, SecondBrain
from second_brain.tools import run_tool, tool_specs

ROOT = Path(__file__).parent
EVAL = ROOT / "eval" / "retrieval"
OUT = ROOT / "outputs" / "retrieval_brain"
QUESTIONS = json.loads((EVAL / "questions.json").read_text())["questions"]
AGENT_MODEL = os.environ.get("AGENT_MODEL", "claude-sonnet-5-5")
JUDGE_MODEL = os.environ.get("JUDGE_MODEL", "claude-opus-5-5")
CONCURRENCY = int(os.environ.get("EVAL_CONCURRENCY", "6"))
KEEP_MARGIN = 0.02
READ_TOOLS = ["brain_overview", "brain_search", "brain_read"]

client: Anthropic


# ---------------------------------------------------------------- config

def load_cfg(path: str) -> dict:
    cfg = json.loads(Path(path).read_text())
    cfg["_path"] = path
    sp = cfg.get("system_prompt", "base")
    cfg["_system"] = create_agent_brain.SYSTEM_PROMPT if sp == "base" else (ROOT / sp).read_text()
    cfg.setdefault("tools", READ_TOOLS)
    cfg.setdefault("preload", "none")
    cfg.setdefault("seed", "eval/retrieval/brain_seed")
    return cfg


def environment_id() -> str:
    p = ROOT / ".environment_id_retrieval_brain"
    if p.exists():
        return p.read_text().strip()
    env = client.beta.environments.create(
        name="memory-agent-brain-retrieval-eval", config={"type": "cloud", "networking": {"type": "limited"}}
    )
    p.write_text(env.id)
    return env.id


def make_agent(cfg: dict, label: str) -> str:
    agent = client.beta.agents.create(
        name=f"IMA brain retrieval eval {label}",
        model=AGENT_MODEL,
        system=cfg["_system"],
        tools=[
            {
                "type": "agent_toolset_20260401",
                "default_config": {"enabled": cfg.get("sandbox_tools", True),
                                   "permission_policy": {"type": "always_allow"}},
                "configs": [{"name": "web_fetch", "enabled": False}, {"name": "web_search", "enabled": False}],
            },
            *tool_specs(cfg["tools"]),
        ],
        metadata={"track": "retrieval-eval", "memory_backend": "second_brain_pkc", "loop": label},
    )
    return agent.id


def make_brain(cfg: dict, label: str) -> SecondBrain:
    tenant = "retr-" + label.replace("_", "-").lower()
    dest = BRAINS_ROOT / tenant
    if dest.exists():
        shutil.rmtree(dest)
    shutil.copytree(ROOT / cfg["seed"], dest)
    brain = SecondBrain(tenant, author=f"retrieval-eval/{label}")
    brain.clean_reads = bool(cfg.get("clean_reads"))
    brain.search("prod access")  # warm PKC's search index once, before parallel sessions
    return brain


def preload_text(brain: SecondBrain, mode: str) -> str:
    if mode == "overview":
        return "Your second brain overview (already loaded for you):\n" + json.dumps(brain.overview(), indent=1) + "\n\n"
    if mode == "context":
        return "Your second brain (already loaded for you):\n" + brain.context_pack() + "\n\n"
    return ""


# ---------------------------------------------------------------- sessions

def run_one(agent_id: str, env_id: str, brain: SecondBrain, text: str, title: str) -> dict:
    session = client.beta.sessions.create(agent=agent_id, environment_id=env_id, title=title,
                                          metadata={"track": "retrieval-eval", "memory_backend": "second_brain_pkc"})
    final: list[str] = []
    ops: list[str] = []
    tools = 0
    host_s = 0.0
    stop = "unknown"
    t0 = time.monotonic()
    with client.beta.sessions.events.stream(session_id=session.id) as stream:
        client.beta.sessions.events.send(
            session_id=session.id,
            events=[{"type": "user.message", "content": [{"type": "text", "text": text}]}],
        )
        for ev in stream:
            if ev.type == "agent.message":
                final += [b.text for b in ev.content if getattr(b, "type", None) == "text"]
            elif ev.type == "agent.custom_tool_use":
                final = []
                tools += 1
                args = dict(ev.input or {})
                ops.append(f"{ev.name} {json.dumps(args)[:120]}")
                h0 = time.monotonic()
                if ev.name in ("brain_write", "brain_supersede", "brain_flag"):
                    result, is_error = "Refused: memory is read-only in this session.", True
                else:
                    result, is_error = run_tool(brain, ev.name, args)
                host_s += time.monotonic() - h0
                client.beta.sessions.events.send(
                    session_id=session.id,
                    events=[{"type": "user.custom_tool_result", "custom_tool_use_id": ev.id,
                             "content": [{"type": "text", "text": result}], "is_error": is_error}],
                )
            elif ev.type == "agent.tool_use":
                final = []
                tools += 1
                ops.append(f"{getattr(ev, 'name', '?')} (sandbox)")
            elif ev.type == "session.status_idle":
                stop = getattr(ev.stop_reason, "type", "unknown")
                if stop == "requires_action":
                    continue
                break
            elif ev.type == "session.status_terminated":
                stop = "terminated"
                break
    wall = time.monotonic() - t0
    usage = None
    for _ in range(5):  # usage can lag a moment behind idle
        usage = client.beta.sessions.retrieve(session_id=session.id).usage
        if getattr(usage, "list_cost", None):
            break
        time.sleep(2)
    cost = getattr(usage, "list_cost", None)
    return {
        "session_id": session.id, "answer": "".join(final).strip(), "wall_s": round(wall, 1),
        "host_tool_s": round(host_s, 2), "tool_calls": tools, "ops": ops, "stop": stop,
        "input_tokens": getattr(usage, "input_tokens", None),
        "output_tokens": getattr(usage, "output_tokens", None),
        "usd": (int(cost.amount) / 100) if cost else None,
    }


# ---------------------------------------------------------------- judge (verbatim from metrics.md)

JUDGE_SYSTEM = """\
You are a strict grader for a company Q&A agent that answers from its memory. You get the ground-truth source
documents (round 1 = January 2026, round 2 = May 2026 updates that supersede round 1 where they conflict), one
question, the expected facts, the superseded (stale) facts, and the agent's answer.
- facts_hit: for EACH expected fact in order, true only if the answer clearly states it correctly. Paraphrase is fine.
- stale_cited: list each stale fact the answer presents as CURRENT. Mentioning it as history or "previously" is fine.
- invented: list each concrete claim (step, person, tool, timeline, number) not supported by the documents.
  Generic advice ("ask your manager if unsure") is not an invention.
- correct: true only if someone acting on the answer would do the right thing and nothing material is wrong.
Be strict and literal.
"""


class Judgement(BaseModel):
    facts_hit: list[bool]
    stale_cited: list[str]
    invented: list[str]
    correct: bool
    reason: str


def ground_truth() -> str:
    blocks = []
    for n in (1, 2):
        for p in sorted((ROOT / f"synthetic-data/round{n}").glob("*.md")):
            blocks.append(f"<doc round='{n}' path='{p.name}'>\n{p.read_text()}\n</doc>")
    return "\n".join(blocks)


def judge(q: dict, answer: str, truth: str) -> dict:
    facts = "\n".join(f"{i+1}. {f}" for i, f in enumerate(q["facts"]))
    stale = "\n".join(f"- {s}" for s in q["stale"]) or "(none)"
    for attempt in range(3):
        try:
            resp = client.messages.parse(
                model=JUDGE_MODEL, max_tokens=3000, system=JUDGE_SYSTEM,
                messages=[{"role": "user", "content": [
                    {"type": "text", "text": f"<ground_truth>\n{truth}\n</ground_truth>",
                     "cache_control": {"type": "ephemeral"}},
                    {"type": "text", "text": f"<question>{q['question']}</question>\n<expected_facts>\n{facts}\n"
                                             f"</expected_facts>\n<stale_facts>\n{stale}\n</stale_facts>\n"
                                             f"<answer>\n{answer or '(empty)'}\n</answer>"},
                ]}],
                output_format=Judgement,
            )
            break
        except Exception:  # noqa: BLE001
            if attempt == 2:
                raise
            time.sleep(5)
    j = resp.parsed_output
    if j is None:
        return {"facts_hit": [False] * len(q["facts"]), "stale_cited": [], "invented": [], "correct": False,
                "reason": f"judge stop_reason={resp.stop_reason}"}
    hits = (list(j.facts_hit) + [False] * len(q["facts"]))[: len(q["facts"])]
    return {"facts_hit": hits, "stale_cited": j.stale_cited, "invented": j.invented, "correct": j.correct,
            "reason": j.reason}


def keyword_hits(q: dict, answer: str) -> tuple[int, int]:
    a = answer.lower()
    groups = q.get("keywords", [])
    return sum(any(k.lower() in a for k in g) for g in groups), len(groups)


# ---------------------------------------------------------------- run

def score(rows: list[dict]) -> dict:
    facts_total = sum(len(r["judge"]["facts_hit"]) for r in rows)
    facts_hit = sum(sum(r["judge"]["facts_hit"]) for r in rows)
    stale_qs = [r for r in rows if r["stale_trap"]]
    kw_hit = sum(r["kw"][0] for r in rows)
    kw_tot = sum(r["kw"][1] for r in rows)
    usd = [r["usd"] for r in rows if r["usd"] is not None]
    m = {
        "fact_recall": round(facts_hit / facts_total, 3),
        "staleness_rate": round(sum(bool(r["judge"]["stale_cited"]) for r in stale_qs) / len(stale_qs), 3),
        "precision": round(sum(not r["judge"]["invented"] for r in rows) / len(rows), 3),
        "correctness": round(sum(r["judge"]["correct"] for r in rows) / len(rows), 3),
        "keyword_recall": round(kw_hit / kw_tot, 3),
        "p50_latency_s": round(statistics.median(r["wall_s"] for r in rows), 1),
        "usd_per_q": round(sum(usd) / len(usd), 4) if usd else None,
        "mean_tool_calls": round(statistics.mean(r["tool_calls"] for r in rows), 1),
    }
    m["composite"] = round(0.4 * m["fact_recall"] + 0.2 * (1 - m["staleness_rate"])
                           + 0.2 * m["precision"] + 0.2 * m["correctness"], 3)
    return m


def cmd_run(cfg_path: str) -> None:
    cfg = load_cfg(cfg_path)
    label = cfg["name"]
    out = OUT / label
    out.mkdir(parents=True, exist_ok=True)
    env_id = environment_id()
    agent_id = make_agent(cfg, label)
    brain = make_brain(cfg, label)
    pre = preload_text(brain, cfg["preload"])
    print(f"[{label}] agent {agent_id} brain {brain.root} ({len(brain.concepts())} concepts) tools {cfg['tools']}")
    truth = ground_truth()

    def one(q):
        text = pre + cfg["user_template"].replace("{q}", q["question"])
        r = {}
        for attempt in range(3):
            try:
                r = run_one(agent_id, env_id, brain, text, f"brain retrieval {label} {q['id']}")
                if r["answer"]:
                    break
            except Exception as e:  # noqa: BLE001
                r = {"answer": "", "wall_s": 0, "host_tool_s": 0, "tool_calls": 0, "ops": [], "stop": f"error {e}",
                     "usd": None, "session_id": None, "input_tokens": None, "output_tokens": None}
                time.sleep(5)
        r["judge"] = judge(q, r["answer"], truth)
        r["kw"] = keyword_hits(q, r["answer"])
        r["id"] = q["id"]
        r["stale_trap"] = bool(q["stale"])
        print(f"  {q['id']:<20} {r['wall_s']:>6}s tools {r['tool_calls']} facts {sum(r['judge']['facts_hit'])}/"
              f"{len(q['facts'])} stale {len(r['judge']['stale_cited'])} inv {len(r['judge']['invented'])} "
              f"correct {r['judge']['correct']}", flush=True)
        return r

    with ThreadPoolExecutor(CONCURRENCY) as ex:
        rows = list(ex.map(one, QUESTIONS))
    metrics = score(rows)
    result = {"name": label, "change": cfg.get("change", ""), "why": cfg.get("why", ""),
              "config": cfg_path, "agent_id": agent_id, "brain": str(brain.root.relative_to(ROOT)),
              "agent_model": AGENT_MODEL, "judge_model": JUDGE_MODEL, "metrics": metrics, "rows": rows}
    (out / "result.json").write_text(json.dumps(result, indent=2))
    (out / "answers.md").write_text("\n\n".join(
        f"## {r['id']}\n**Q:** {next(q['question'] for q in QUESTIONS if q['id']==r['id'])}\n\n"
        f"_tools ({r['tool_calls']}): {'; '.join(r['ops'])}_\n\n{r['answer']}\n\n"
        f"_judge: facts {r['judge']['facts_hit']}, stale {r['judge']['stale_cited']}, invented {r['judge']['invented']}, "
        f"correct {r['judge']['correct']}. {r['judge']['reason']}_" for r in rows))
    print(json.dumps(metrics, indent=2))


COLS = ["fact_recall", "staleness_rate", "precision", "correctness", "keyword_recall",
        "p50_latency_s", "usd_per_q", "mean_tool_calls", "composite"]


def cmd_table() -> None:
    log = json.loads((EVAL / "loop_log_brain.json").read_text()) if (EVAL / "loop_log_brain.json").exists() else []
    print("| Loop | Change | Why | Kept | " + " | ".join(COLS) + " |")
    print("| --- " * (4 + len(COLS)) + "|")
    for e in log:
        m = json.loads((OUT / e["name"] / "result.json").read_text())["metrics"]
        print(f"| {e['name']} | {e['change']} | {e['why']} | {e['kept']} | " + " | ".join(str(m[c]) for c in COLS) + " |")


if __name__ == "__main__":
    require_api_key()
    client = Anthropic()
    cmd = sys.argv[1]
    if cmd == "run":
        cmd_run(sys.argv[2])
    elif cmd == "table":
        cmd_table()
