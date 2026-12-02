"""
Session runner for the second-brain backend. Mirrors common.run_session, but the
memory is custom tools against a PKC bundle on this host instead of a mounted
memory store. Outputs use the same file names under outputs/second_brain/, so
judge.py (OUTPUT_DIR=outputs/second_brain) and memory_diff.py read them as-is.
"""
from __future__ import annotations

import json
import os
import time
from pathlib import Path

from env_setup import require_api_key  # loads .env

from anthropic import Anthropic

from common import upload_round
from second_brain.adapter import SecondBrain
from second_brain.tools import run_tool

IDS_FILE = Path(".brain_ids.json")


def output_dir(tenant: str) -> Path:
    return Path("outputs") / ("second_brain" if tenant == "default" else f"second_brain-{tenant}")


def run_brain_session(*, label: str, title: str, user_message: str, round_dir: Path | None,
                      question: str, tenant: str = "default") -> str:
    require_api_key()
    if not IDS_FILE.exists():
        raise SystemExit("Missing .brain_ids.json. Run create_agent_brain.py first.")
    ids = json.loads(IDS_FILE.read_text())
    client = Anthropic()
    brain = SecondBrain(tenant, author=f"institutional-memory-agent/{label}")
    brain.init()

    if label == "session1" and brain.concepts() and os.environ.get("FRESH") != "1":
        raise SystemExit(f"Brain {brain.root} already holds {len(brain.concepts())} concepts, so session 1 "
                         "would not be a clean baseline. Use a new tenant, delete the brain, or set FRESH=1.")

    resources: list[dict] = []
    if round_dir is not None:
        print(f"Uploading {round_dir}/ with the Files API...")
        resources += upload_round(client, round_dir)

    session = client.beta.sessions.create(
        agent=ids["agent_id"],
        environment_id=ids["environment_id"],
        title=f"[second brain:{tenant}] {title}",
        resources=resources,
        metadata={"run": label, "memory_backend": "second_brain_pkc", "tenant": tenant},
    )
    print(f"\nSession {session.id} started ({title}, tenant {tenant}, brain {brain.root})")

    transcript: list[str] = []
    final_parts: list[str] = []
    errors: list[str] = []
    stop_reason = "unknown"
    tool_calls = 0
    host_tool_seconds = 0.0
    started = time.monotonic()
    first_token_at: float | None = None

    with client.beta.sessions.events.stream(session_id=session.id) as stream:
        client.beta.sessions.events.send(
            session_id=session.id,
            events=[{"type": "user.message", "content": [{"type": "text", "text": user_message}]}],
        )
        for event in stream:
            if event.type == "agent.message":
                for block in event.content:
                    if getattr(block, "type", None) == "text":
                        if first_token_at is None:
                            first_token_at = time.monotonic()
                        transcript.append(block.text)
                        final_parts.append(block.text)
                        print(block.text, end="", flush=True)
            elif event.type == "agent.custom_tool_use":
                final_parts = []
                transcript.append("\n")
                tool_calls += 1
                t0 = time.monotonic()
                result, is_error = run_tool(brain, event.name, dict(event.input or {}))
                host_tool_seconds += time.monotonic() - t0
                print(f"\n  [brain: {event.name} {json.dumps(event.input)[:110]}]{' REFUSED' if is_error else ''}", flush=True)
                client.beta.sessions.events.send(
                    session_id=session.id,
                    events=[{
                        "type": "user.custom_tool_result",
                        "custom_tool_use_id": event.id,
                        "content": [{"type": "text", "text": result}],
                        "is_error": is_error,
                    }],
                )
            elif event.type == "agent.tool_use":
                final_parts = []
                transcript.append("\n")
                print(f"\n  [{getattr(event, 'name', '?')}]", flush=True)
            elif event.type == "session.error":
                err = getattr(event, "error", None)
                msg = f"{getattr(err, 'type', 'error')}: {getattr(err, 'message', '') or err}"
                errors.append(msg)
                print(f"\n  [session.error] {msg}", flush=True)
            elif event.type == "session.status_idle":
                stop_reason = getattr(event.stop_reason, "type", "unknown")
                if stop_reason == "requires_action":
                    continue
                print(f"\n\n[agent idle: {stop_reason}]")
                break
            elif event.type == "session.status_terminated":
                stop_reason = "terminated"
                print("\n\n[session terminated]")
                break

    wall = time.monotonic() - started
    answer = "".join(final_parts).strip()
    out = output_dir(tenant)
    out.mkdir(parents=True, exist_ok=True)
    (out / f"{label}.txt").write_text(f"=== {title.upper()} ===\nQuestion: {question}\n\n--- ANSWER ---\n{answer}\n")
    (out / f"{label}_transcript.txt").write_text("".join(transcript))

    snap = brain.snapshot()
    (out / f"memory_after_{label}.json").write_text(json.dumps(snap, indent=2))
    validate, doctor = brain.validate(), brain.doctor()
    commit = brain.commit(f"{label}: {title} (session {session.id})")
    (out / f"brain_health_{label}.json").write_text(json.dumps({"validate": validate, "doctor": doctor}, indent=2))

    usage = client.beta.sessions.retrieve(session_id=session.id).usage
    metrics = {
        "label": label,
        "backend": "second_brain_pkc",
        "tenant": tenant,
        "session_id": session.id,
        "wall_seconds": round(wall, 1),
        "seconds_to_first_text": round(first_token_at - started, 1) if first_token_at else None,
        "host_tool_seconds": round(host_tool_seconds, 2),
        "input_tokens": getattr(usage, "input_tokens", None),
        "output_tokens": getattr(usage, "output_tokens", None),
        "cache_read_input_tokens": getattr(usage, "cache_read_input_tokens", None),
        "active_seconds": getattr(usage, "active_seconds", None),
        "list_cost": (
            {"amount_minor_units": usage.list_cost.amount, "currency": usage.list_cost.currency}
            if getattr(usage, "list_cost", None) else None
        ),
        "stop_reason": stop_reason,
        "errors": errors,
        "brain_tool_calls": tool_calls,
        "memory_ops": brain.ops,
        "memory_files": list(snap.keys()),
        "brain_commit": commit,
        "validate_ok": validate.get("ok"),
        "validate_errors": validate.get("errors", []),
        "doctor_issues": [i for i in doctor.get("issues", []) if i.get("kind") != "missing_catalog"],
    }
    (out / f"metrics_{label}.json").write_text(json.dumps(metrics, indent=2))

    print(f"\nSaved {out}/{label}.txt, memory_after_{label}.json, metrics_{label}.json, brain_health_{label}.json")
    print(f"Brain commit {commit}; validate ok={validate.get('ok')}; {len(snap)} concepts")
    print(f"Wall {metrics['wall_seconds']}s, tokens in/out {metrics['input_tokens']}/{metrics['output_tokens']}, cost {metrics['list_cost']}")
    if stop_reason != "end_turn" or not answer:
        raise SystemExit(f"{label} did not finish cleanly (stop_reason={stop_reason}, errors={errors or 'none'}).")
    return answer
