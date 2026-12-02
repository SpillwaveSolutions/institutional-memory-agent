"""Session 2: round 2 docs update/contradict round 1. Same agent, same memory, new session."""
from pathlib import Path

from common import TEST_QUESTION, run_session

MEMORY_INSTRUCTIONS = (
    "Your persistent institutional memory. Some entries may be out of date. "
    "Reconcile against this session's documents and UPDATE existing entries "
    "(do not just append)."
)

USER_MESSAGE = (
    "Updated documents are mounted under /workspace/docs/round2/. Some may "
    "contradict what you learned before.\n"
    "1. Check your memory store first.\n"
    "2. Read the new documents.\n"
    "3. Reconcile conflicts and update memory, noting dates.\n"
    "4. Answer the question. If your answer differs from last time, lead with "
    "what changed and why.\n\n"
    f"QUESTION: {TEST_QUESTION}"
)

if __name__ == "__main__":
    run_session(
        label="session2",
        title="Session 2 - after memory + new context",
        user_message=USER_MESSAGE,
        round_dir=Path("synthetic-data/round2"),
        memory_instructions=MEMORY_INSTRUCTIONS,
    )
    print("\nNext: python memory_diff.py session1 session2")
