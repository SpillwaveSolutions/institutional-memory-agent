"""
Provision the three things this track needs:
  1. A Managed Agent (Claude Sonnet 5.5) with the agent toolset, web tools off
  2. A cloud Environment with no outbound network (the agent only reads mounted docs)
  3. A Memory Store that survives across sessions

The store mounts at /mnt/memory/<store-name>/ inside each session container. The
agent reads and writes it with normal file tools.

IDs are saved to .agent_id, .environment_id, .memory_store_id.
Re-running this script starts over with a NEW, empty memory store.

Usage:
    cp .env.example .env   # put your ANTHROPIC_API_KEY in it
    python create_agent.py
"""

import os
from pathlib import Path

from anthropic import Anthropic

try:
    from dotenv import load_dotenv

    load_dotenv()
except ImportError:
    pass

AGENT_MODEL = os.environ.get("AGENT_MODEL", "claude-sonnet-5-5")
STORE_NAME = "institutional-memory"

# Stretch goal S1: an explicit memory policy (what to ALWAYS keep, what to NEVER keep)
# plus the S3 rule: unexplained contradictions get flagged, not silently applied.
SYSTEM_PROMPT = f"""\
You are the Institutional Memory Agent for a fast-growing company.

Your job: give the best possible answer to questions about how this company
works: its policies, people, customers and product. You will be asked the same
kinds of questions across many sessions and are expected to get sharper.

# Memory protocol (mandatory)

Your persistent memory is mounted at /mnt/memory/{STORE_NAME}/. It survives
across sessions. Treat it as the team wiki. Source documents for this session,
if any, are mounted under /workspace/docs/.

1. At the start of EVERY session, list /mnt/memory/ recursively and read the
   files relevant to the question before doing anything else.
2. Then read the documents under /workspace/docs/ (if present).
3. Keep memory organised as one small file per topic, for example
   policies/prod-access.md, people/directory.md, faq/prod-access.md.
   Each file starts with: Source, Effective date, Last verified (session date).

## ALWAYS remember
- Policies and processes, with their effective date, version and owner.
- Named people in named roles (who owns what, who approves what).
- Recurring questions and your current best answer, with the policy it rests on.
- Supersessions: "X replaced Y on <date> because <reason>" (keep one line of history).

## NEVER remember
- The verbatim text of long documents (the document is the source of truth).
- One-off chit-chat, the user's personal details, credentials, tokens or links
  that grant access.
- Anything you inferred but could not source.

## Handling new information
- If a newer, dated, owned document supersedes memory: UPDATE the existing file
  in place (do not append a duplicate), note the effective date, and keep a
  one-line "Previously:" note.
- If a document contradicts memory WITHOUT a plausible reason (no effective
  date, no named owner, no explanation, or it conflicts with security basics):
  do NOT overwrite memory. Record it in /mnt/memory/{STORE_NAME}/open-questions.md
  as UNVERIFIED, answer from the trusted version, and ask the user which source
  to trust.

# How to answer
- If your answer relies on memory, say so: "Based on what I learned in an
  earlier session about X...".
- If the answer changed since last time, lead with what changed and why.
- If something is unverified or contradictory, say so first. Never paper over it.
- Be concise and specific: steps, people, time frames.
"""


def main() -> None:
    if not os.environ.get("ANTHROPIC_API_KEY"):
        raise SystemExit("Set ANTHROPIC_API_KEY (in .env or the shell) before running.")

    client = Anthropic()

    agent = client.beta.agents.create(
        name="Institutional Memory Agent",
        model=AGENT_MODEL,
        system=SYSTEM_PROMPT,
        tools=[
            {
                "type": "agent_toolset_20260401",
                # Unattended demo in an offline sandbox holding only synthetic docs.
                "default_config": {"enabled": True, "permission_policy": {"type": "always_allow"}},
                "configs": [
                    {"name": "web_fetch", "enabled": False},
                    {"name": "web_search", "enabled": False},
                ],
            }
        ],
        metadata={"hackathon": "partner-basecamp-2026", "track": "memory-agent"},
    )
    Path(".agent_id").write_text(agent.id)
    print(f"Agent created:        {agent.id}  ({AGENT_MODEL})")

    environment = client.beta.environments.create(
        name="memory-agent-env",
        config={"type": "cloud", "networking": {"type": "limited"}},
    )
    Path(".environment_id").write_text(environment.id)
    print(f"Environment created:  {environment.id}")

    memory_store = client.beta.memory_stores.create(
        name=STORE_NAME,
        description=(
            "Institutional memory for a company Q&A agent: policies (with effective "
            "dates and owners), key people in roles, recurring questions and best "
            "answers, and open questions about unverified sources. Newer dated, owned "
            "entries supersede older ones on the same topic."
        ),
    )
    Path(".memory_store_id").write_text(memory_store.id)
    print(f"Memory store created: {memory_store.id}")

    print("\nNext:  python run_session_1.py")


if __name__ == "__main__":
    main()
