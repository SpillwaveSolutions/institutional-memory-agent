"""
Shared plumbing for every session script.

- Loads .env (ANTHROPIC_API_KEY) so nobody has to export the key by hand.
- Uploads a round's docs with the Files API and mounts them read-only into the
  session container under /workspace/docs/<round>/ (this is what the original
  README promised; the original code pasted the docs into the prompt instead).
- Runs one Managed Agents session with the memory store attached, stream-first.
- Saves the answer, a snapshot of the memory store, and usage/cost/latency
  metrics to outputs/ so judge.py and memory_diff.py can read them.
"""

from __future__ import annotations

import json
import time
from pathlib import Path

from anthropic import Anthropic

try:
    from dotenv import load_dotenv

    load_dotenv()
except ImportError:  # python-dotenv is optional
    pass

OUTPUT_DIR = Path("outputs")

TEST_QUESTION = (
    "I just joined the company and I need read-only prod access to debug an "
    "issue tomorrow. What do I do? Be specific about the steps and the people "
    "I need to talk to."
)


def require_ids() -> dict[str, str]:
    ids = {}
    for name in ("agent_id", "environment_id", "memory_store_id"):
        p = Path(f".{name}")
        if not p.exists():
            raise SystemExit(f"Missing .{name}. Run create_agent.py first.")
        ids[name] = p.read_text().strip()
    return ids


def upload_round(client: Anthropic, round_dir: Path) -> list[dict]:
    """Upload every .md in round_dir with the Files API; return file resources."""
    resources = []
    for path in sorted(round_dir.glob("*.md")):
        with path.open("rb") as f:
            uploaded = client.files.upload(file=(path.name, f, "text/plain"))
        mount = f"/workspace/docs/{round_dir.name}/{path.name}"
        print(f"  uploaded {path.name} -> {uploaded.id}  (mounted at {mount})")
        resources.append({"type": "file", "file_id": uploaded.id, "mount_path": mount})
    return resources


def snapshot_memory(client: Anthropic, store_id: str) -> dict[str, str]:
    """Return {path: content} for every memory in the store (all pages)."""
    snap: dict[str, str] = {}
    for item in client.beta.memory_stores.memories.list(store_id, path_prefix="/", view="full"):
        if item.type == "memory":
            snap[item.path] = item.content or ""
    return dict(sorted(snap.items()))


def run_session(
    *,
    label: str,
    title: str,
    user_message: str,
    round_dir: Path | None,
    memory_instructions: str,
    question: str = TEST_QUESTION,
) -> str:
    ids = require_ids()
    client = Anthropic()

    resources: list[dict] = [
        {
            "type": "memory_store",
            "memory_store_id": ids["memory_store_id"],
            "access": "read_write",
            "instructions": memory_instructions,
        }
    ]
    if round_dir is not None:
        print(f"Uploading {round_dir}/ with the Files API...")
        resources += upload_round(client, round_dir)

    session = client.beta.sessions.create(
        agent=ids["agent_id"],
        environment_id=ids["environment_id"],
        title=title,
        resources=resources,
        metadata={"run": label},
    )
    print(f"\nSession {session.id} started ({title})")
    print(f"Trace: https://platform.claude.com/workspaces/default/sessions/{session.id}\n")

    parts: list[str] = []
    memory_ops: list[str] = []
    started = time.monotonic()
    first_token_at: float | None = None

    # Stream-first: open the stream, then send, so no early events are missed.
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
                        parts.append(block.text)
                        print(block.text, end="", flush=True)
            elif event.type == "agent.tool_use":
                name = getattr(event, "name", "?")
                inp = getattr(event, "input", {}) or {}
                target = str(inp.get("path") or inp.get("file_path") or inp.get("command") or "")
                if "/mnt/memory" in target:
                    memory_ops.append(f"{name} {target}")
                    print(f"\n  [memory: {name}  {target[:120]}]", flush=True)
                else:
                    print(f"\n  [{name}]", flush=True)
            elif event.type == "session.status_idle":
                if getattr(event.stop_reason, "type", None) == "requires_action":
                    continue
                print("\n\n[agent finished]")
                break
            elif event.type == "session.status_terminated":
                print("\n\n[session terminated]")
                break

    wall = time.monotonic() - started
    answer = "".join(parts)
    OUTPUT_DIR.mkdir(exist_ok=True)

    (OUTPUT_DIR / f"{label}.txt").write_text(
        f"=== {title.upper()} ===\nQuestion: {question}\n\n--- ANSWER ---\n{answer}\n"
    )

    snap = snapshot_memory(client, ids["memory_store_id"])
    (OUTPUT_DIR / f"memory_after_{label}.json").write_text(json.dumps(snap, indent=2))

    # Lab 2: cost and latency for this session
    usage = client.beta.sessions.retrieve(session_id=session.id).usage
    metrics = {
        "label": label,
        "session_id": session.id,
        "wall_seconds": round(wall, 1),
        "seconds_to_first_text": round(first_token_at - started, 1) if first_token_at else None,
        "input_tokens": getattr(usage, "input_tokens", None),
        "output_tokens": getattr(usage, "output_tokens", None),
        "cache_read_input_tokens": getattr(usage, "cache_read_input_tokens", None),
        "active_seconds": getattr(usage, "active_seconds", None),
        "list_cost": (
            {"amount_minor_units": usage.list_cost.amount, "currency": usage.list_cost.currency}
            if getattr(usage, "list_cost", None)
            else None
        ),
        "memory_ops": memory_ops,
        "memory_files": list(snap.keys()),
    }
    (OUTPUT_DIR / f"metrics_{label}.json").write_text(json.dumps(metrics, indent=2))

    print(f"\nSaved outputs/{label}.txt, memory_after_{label}.json, metrics_{label}.json")
    print(f"Wall {metrics['wall_seconds']}s, tokens in/out {metrics['input_tokens']}/{metrics['output_tokens']}, cost {metrics['list_cost']}")
    return answer
