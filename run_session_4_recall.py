"""Stretch S4: the "What have you learned?" test. No new docs, memory only."""
from common import run_session

QUESTION = (
    "Summarise everything you have learned about this domain across our previous "
    "sessions: current policies (with dates), who owns what, what changed over "
    "time, and anything you are unsure about."
)

if __name__ == "__main__":
    run_session(
        label="session4",
        title="Session 4 - what have you learned?",
        user_message=f"No new documents this time. Use only your memory store.\n\n{QUESTION}",
        round_dir=None,
        memory_instructions="Your persistent institutional memory. Read it; do not change it this session.",
        question=QUESTION,
    )
