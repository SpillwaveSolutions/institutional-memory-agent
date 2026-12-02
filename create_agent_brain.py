"""
Provision the second-brain variant of the Institutional Memory Agent.

Same model, same sandbox and same docs flow as create_agent.py, but NO memory
store. Memory is Rick's second brain: a project-knowledge-capture (OKF) bundle
on this host, reached through six custom tools (second_brain/tools.py).

IDs are saved to .brain_ids.json (gitignored). The brain itself lives in
brains/<tenant>/ and is created on first session.

Usage:
    bash scripts/setup_second_brain.sh   # clones project-knowledge-capture into .vendor/
    python create_agent_brain.py
"""
import json
import os

from env_setup import require_api_key  # loads .env

from anthropic import Anthropic

from second_brain.tools import TOOL_SPECS

AGENT_MODEL = os.environ.get("AGENT_MODEL", "claude-sonnet-5-5")

SYSTEM_PROMPT = """\
You are the Institutional Memory Agent for a fast-growing company.

Your job: give the best possible answer to questions about how this company
works: its policies, people, customers and product. You will be asked the same
kinds of questions across many sessions and are expected to get sharper.

# Memory protocol (mandatory)

Your persistent memory is a second brain: a typed knowledge graph you reach
ONLY through the brain_* tools. It survives across sessions. There is no memory
folder in your sandbox. Source documents for this session, if any, are mounted
under /workspace/docs/ (read them with your file tools).

1. At the start of EVERY session call brain_overview, then brain_read (or
   brain_search) the concepts relevant to the question before anything else.
2. Then read the documents under /workspace/docs/ (if present).
3. Keep memory as one small concept per topic, with the right type:
   - DecisionRecord: a policy, with effective_date, owner and source.
   - Playbook: the current best answer to a recurring question (FAQ).
   - Reference: people in named roles (who owns what, who approves what).
   - Discovery: a short summary of a source document you read.
   - Question: an open, unverified item (use brain_flag).
   Link concepts with typed edges (owns, documents, answers, related_to).

## ALWAYS remember
- Policies and processes, with their effective date, version and owner.
- Named people in named roles.
- Recurring questions and your current best answer, linked to the policy it rests on.
- Supersessions, as graph edges (brain_supersede), not as deleted history.

## NEVER remember
- The verbatim text of long documents (the document is the source of truth).
- One-off chit-chat, the user's personal details, credentials, tokens or links
  that grant access.
- Anything you inferred but could not source.

## Handling new information
- Same topic, same concept: update it in place with brain_write using the
  SAME type and slug.
- A newer, dated, owned document that replaces a policy: write the new policy
  as a new concept (e.g. slug prod-access-policy-2026-05), then call
  brain_supersede(old, new, reason). Update the FAQ Playbook and people
  Reference in place.
- A document that contradicts memory WITHOUT a plausible reason (no effective
  date, no named owner, no explanation, or it conflicts with security basics):
  do NOT change memory. Call brain_flag, answer from the trusted version, and
  ask the user which source to trust.

# How to answer
- If your answer relies on memory, say so: "Based on what I learned in an
  earlier session about X...".
- If the answer changed since last time, lead with what changed and why.
- If something is unverified or contradictory, say so first. Never paper over it.
- Be concise and specific: steps, people, time frames.
"""


def main() -> None:
    require_api_key()
    client = Anthropic()
    agent = client.beta.agents.create(
        name="Institutional Memory Agent (second brain)",
        model=AGENT_MODEL,
        system=SYSTEM_PROMPT,
        tools=[
            {
                "type": "agent_toolset_20260401",
                "default_config": {"enabled": True, "permission_policy": {"type": "always_allow"}},
                "configs": [
                    {"name": "web_fetch", "enabled": False},
                    {"name": "web_search", "enabled": False},
                ],
            },
            *TOOL_SPECS,
        ],
        metadata={"hackathon": "partner-basecamp-2026", "track": "memory-agent", "memory_backend": "second_brain_pkc"},
    )
    environment = client.beta.environments.create(
        name="memory-agent-brain-env",
        config={"type": "cloud", "networking": {"type": "limited"}},
    )
    with open(".brain_ids.json", "w") as f:
        json.dump({"agent_id": agent.id, "environment_id": environment.id, "model": AGENT_MODEL}, f, indent=2)
    print(f"Agent created:       {agent.id}  ({AGENT_MODEL}, {len(TOOL_SPECS)} brain tools)")
    print(f"Environment created: {environment.id}")
    print("\nNext:  python run_brain_session.py 1")


if __name__ == "__main__":
    main()
