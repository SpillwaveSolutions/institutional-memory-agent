"""
Ask the agent a free question against its memory store. No new documents.

    python web/ask.py "Who is Head of Engineering now?"

Used by web/server.py. Saves outputs/ask.txt, memory_after_ask.json, metrics_ask.json.
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from common import run_session  # noqa: E402

if __name__ == "__main__":
    question = " ".join(sys.argv[1:]).strip()
    if not question:
        raise SystemExit('Usage: python web/ask.py "your question"')
    run_session(
        label="ask",
        title="Ask - memory only",
        user_message=f"No new documents this time. Use only your memory store.\n\nQUESTION: {question}",
        round_dir=None,
        memory_instructions="Your persistent institutional memory. Read it; do not change it this session.",
        question=question,
    )
