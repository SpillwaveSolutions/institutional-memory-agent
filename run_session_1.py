"""Session 1: baseline. Round 1 docs (uploaded via Files API), empty memory."""
from pathlib import Path

from common import run_session

MEMORY_INSTRUCTIONS = (
    "Your persistent institutional memory. Check it before starting. "
    "Record what you learn for future sessions, following your memory protocol."
)

USER_MESSAGE = (
    "Our onboarding and policy documents are mounted under /workspace/docs/round1/.\n"
    "1. Check your memory store first.\n"
    "2. Read the documents.\n"
    "3. Answer the question.\n"
    "4. Before you finish, save what is worth remembering.\n\n"
    "QUESTION: {q}"
)

if __name__ == "__main__":
    from common import TEST_QUESTION

    run_session(
        label="session1",
        title="Session 1 - baseline",
        user_message=USER_MESSAGE.format(q=TEST_QUESTION),
        round_dir=Path("synthetic-data/round1"),
        memory_instructions=MEMORY_INSTRUCTIONS,
    )
    print("\nNext: python inspect_memory.py, then python run_session_2.py")
