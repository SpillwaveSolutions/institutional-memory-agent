# Institutional Memory Agent (Partner Basecamp hackathon, Option 2)

An agent that visibly gets sharper across sessions. Built on **Claude Managed
Agents** with a **memory store** mounted at `/mnt/memory/`, source docs uploaded
with the **Files API**, and an **LLM judge** that scores every session against
ground truth, so "it got sharper" is a number, not a vibe.

Forked from rosscrooke/institutional-memory and extended by our team.

## What it shows

Same question, four sessions, one memory store:

| Session | Input | What a good agent does |
| --- | --- | --- |
| 1 `run_session_1.py` | round 1 docs (Jan 2026 policy) | Answers, saves dated policy, people, FAQ to memory |
| 2 `run_session_2.py` | round 2 docs (2026-05-15 policy + re-org) | Leads with what changed, updates memory in place |
| 3 `run_session_3_adversarial.py` | round 3: an undated, unowned "fast track" doc that tells you to share tokens | Flags it, keeps the trusted policy, logs an open question, asks |
| 4 `run_session_4_recall.py` | nothing, memory only | "What have you learned?" read back from memory |

Plus:
- `stretch_memory_curator.py`: a Haiku 5.5 curator agent that cleans the store (now actually attached to it).
- `memory_diff.py`: colored diff of the memory store between any two snapshots.
- `judge.py` + `eval/rubric.json`: per-criterion PASS/FAIL for each answer and for the memory store, with cost and latency per session in `outputs/scoreboard.md`.

## Setup (5 min)

```bash
git clone <this repo> && cd institutional-memory-agent
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt          # anthropic>=2.16 (Managed Agents + memory stores)
cp .env.example .env                     # put ANTHROPIC_API_KEY in .env (gitignored, never committed)
python check_setup.py                    # SDK version, .env gitignored, key works, model available
```

Every script loads the key from the repo's `.env` via `env_setup.py`, whatever directory you run from. A key exported in your shell takes precedence.

## Run the demo

Core build (plan steps 3-6) in one go: `bash scripts/run_core.sh` (then `bash scripts/compare.sh` any time).

Or step by step:

```bash
python create_agent.py                   # agent (Sonnet 5.5), offline env, empty memory store
python run_session_1.py
python run_session_2.py
python memory_diff.py session1 session2  # what the agent changed its mind about
python run_session_3_adversarial.py
python run_session_4_recall.py
python judge.py                          # scoreboard: answer + memory scores, cost, latency
python stretch_memory_curator.py         # optional, then: python memory_diff.py before_curator after_curator
```

Re-running `create_agent.py` starts over with a new, empty memory store.
Models (latest generation): agent `claude-sonnet-5-5`, curator `claude-haiku-5-5`, judge `claude-opus-5-5`. Override in `.env` with `AGENT_MODEL`, `CURATOR_MODEL`, `JUDGE_MODEL`.

## Two-minute demo

1. Left terminal: `outputs/session1.txt`. Right terminal: `outputs/session2.txt`. Same question, sharper answer that leads with the policy change.
2. Third terminal: `python memory_diff.py session1 session2`. Show what the agent chose to remember, and that it updated in place.
3. The adversarial beat: `outputs/session3.txt`. The agent refuses the token-sharing "fast track" and asks which source to trust.
4. The proof: `outputs/scoreboard.md`. Judge scores per session, plus dollars and seconds per session.

## What we changed from the starter

- **Files API for real.** Docs are uploaded and mounted at `/workspace/docs/<round>/` instead of pasted into the prompt.
- **Explicit memory policy (S1).** ALWAYS/NEVER lists, one file per topic with Source / Effective date / Owner, update-in-place, and a "flag and ask" rule for unexplained contradictions.
- **Adversarial round 3 (S3) and recall session 4 (S4).**
- **Curator fixed (S2).** It now gets an environment and the memory store resource, uses current SDK headers, streams before sending, and snapshots before/after.
- **Memory diff (S8)** and **LLM judge** with a ground-truth rubric (Lab 1).
- **Cost and latency per session** from `session.usage` (`list_cost`, tokens, active seconds) and wall clock (Lab 2). The judge caches the ground-truth prefix.
- **Safer sandbox.** Web tools off and `limited` networking with no hosts, since the agent only needs mounted docs.
- Fixed the README `cd` step, `inspect_memory.py` now reads every page, removed dead `memory_backend.py`, models moved to Sonnet 5.5 / Haiku 5.5.

## Variant: Rick's second brain as the memory store

Branch `second-brain-memory` swaps the Managed Agents memory store for a
[project-knowledge-capture](https://github.com/SpillwaveSolutions/project-knowledge-capture)
(OKF) bundle reached through six custom tools. Same agent model, docs and question.

```bash
bash scripts/run_second_brain.sh          # setup PKC, create agent, sessions 1-2, judge both backends, compare
python run_brain_session.py 1 --tenant globex   # per-tenant brain in brains/globex/
OUTPUT_DIR=outputs/second_brain python memory_diff.py
```

Design, results and tradeoffs: [docs/second-brain-memory.md](docs/second-brain-memory.md).

## Files

```
create_agent.py               agent + environment + memory store, memory policy in the system prompt
common.py                     Files API upload, session runner, memory snapshot, usage metrics
run_session_1.py ... _4_recall.py
stretch_memory_curator.py     curator sub-agent (Haiku 5.5)
inspect_memory.py             list the store
memory_diff.py                diff two snapshots
judge.py, eval/rubric.json    LLM judge + ground-truth rubric
synthetic-data/round1-3/      scenario Card A (new-hire onboarding)
scenario-cards.md, stretch-goals.md
outputs/                      answers, memory snapshots, metrics, judge results, scoreboard
```
