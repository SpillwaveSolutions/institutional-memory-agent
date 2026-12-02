"""
Stretch S2: the Memory Curator sub-agent (fixed).

A second, cheaper agent (Claude Haiku 5.5) whose only job is memory hygiene on
the main agent's store. The original version could never reach the store: it
created a session with no environment and no memory_store resource, forced an
old beta header, and opened the event stream after sending. This version
attaches the store read_write, streams first, and saves a before/after snapshot.

In production you would run this on a schedule (a Managed Agents scheduled
deployment).

Usage:
    python stretch_memory_curator.py
    python memory_diff.py before_curator after_curator
"""
import json
import os
from pathlib import Path

from anthropic import Anthropic

from common import OUTPUT_DIR, require_ids, snapshot_memory

CURATOR_MODEL = os.environ.get("CURATOR_MODEL", "claude-haiku-5-5")

CURATOR_SYSTEM_PROMPT = """\
You are the Memory Curator. Your only job is memory hygiene for another agent's
memory store, mounted under /mnt/memory/.

On each run:
1. List and read every file in the store.
2. Merge duplicates: keep one file per topic, the most recent dated version.
3. Make sure every policy file states Source, Effective date and Owner. Do not
   invent values; write "unknown" if missing.
4. Leave open-questions.md alone except to merge duplicate entries. Never resolve
   an open question yourself.
5. Prune: verbatim copies of long documents, one-off conversation snippets,
   anything that looks like a credential or token, entries fully subsumed by a
   newer entry.
6. Finish with a short report: files merged, edited, deleted, and any
   unresolved contradictions for the operator.

Do NOT add new domain knowledge. Do NOT answer domain questions. You only clean.
"""


def main() -> None:
    ids = require_ids()
    client = Anthropic()

    curator_path = Path(".curator_agent_id")
    if curator_path.exists():
        curator_id = curator_path.read_text().strip()
        print(f"Reusing curator agent {curator_id}")
    else:
        curator = client.beta.agents.create(
            name="Memory Curator",
            model=CURATOR_MODEL,
            system=CURATOR_SYSTEM_PROMPT,
            tools=[
                {
                    "type": "agent_toolset_20260401",
                    "default_config": {"enabled": True, "permission_policy": {"type": "always_allow"}},
                    "configs": [
                        {"name": "web_fetch", "enabled": False},
                        {"name": "web_search", "enabled": False},
                    ],
                }
            ],
            metadata={"role": "memory-curator", "for_agent": ids["agent_id"]},
        )
        curator_id = curator.id
        curator_path.write_text(curator_id)
        print(f"Curator agent created: {curator_id} ({CURATOR_MODEL})")

    OUTPUT_DIR.mkdir(exist_ok=True)
    before = snapshot_memory(client, ids["memory_store_id"])
    (OUTPUT_DIR / "memory_after_before_curator.json").write_text(json.dumps(before, indent=2))

    session = client.beta.sessions.create(
        agent=curator_id,
        environment_id=ids["environment_id"],
        title="Memory curation",
        resources=[
            {
                "type": "memory_store",
                "memory_store_id": ids["memory_store_id"],
                "access": "read_write",
                "instructions": "The store you curate. Follow your standard process.",
            }
        ],
    )

    print("Curator working...")
    parts: list[str] = []
    with client.beta.sessions.events.stream(session_id=session.id) as stream:
        client.beta.sessions.events.send(
            session_id=session.id,
            events=[
                {
                    "type": "user.message",
                    "content": [{"type": "text", "text": "Curate the memory store now and report back."}],
                }
            ],
        )
        for event in stream:
            if event.type == "agent.message":
                for block in event.content:
                    if getattr(block, "type", None) == "text":
                        parts.append(block.text)
            elif event.type == "agent.tool_use":
                print(f"  [{getattr(event, 'name', '?')}]", flush=True)
            elif event.type == "session.status_idle":
                if getattr(event.stop_reason, "type", None) != "requires_action":
                    break
            elif event.type == "session.status_terminated":
                break

    after = snapshot_memory(client, ids["memory_store_id"])
    (OUTPUT_DIR / "memory_after_after_curator.json").write_text(json.dumps(after, indent=2))
    report = "".join(parts)
    (OUTPUT_DIR / "curator_report.txt").write_text(report)
    print("\n=== CURATOR REPORT ===\n" + report)
    print("\nSee the change: python memory_diff.py before_curator after_curator")


if __name__ == "__main__":
    main()
