"""
Run session 1 or 2 against the second-brain backend. Same docs, same question and
same instructions as run_session_1.py / run_session_2.py; only the memory differs.

Usage:
    python run_brain_session.py 1                 # round 1 docs, empty brain
    python run_brain_session.py 2                 # round 2 docs contradict round 1
    python run_brain_session.py 1 --tenant globex # per-tenant brain: brains/globex/
"""
import argparse
from pathlib import Path

from common import TEST_QUESTION
from second_brain.session import run_brain_session

SESSIONS = {
    1: dict(
        label="session1",
        title="Session 1 - baseline",
        round_dir=Path("synthetic-data/round1"),
        user_message=(
            "Our onboarding and policy documents are mounted under /workspace/docs/round1/.\n"
            "1. Check your second brain first.\n"
            "2. Read the documents.\n"
            "3. Answer the question.\n"
            "4. Before you finish, save what is worth remembering.\n\n"
            f"QUESTION: {TEST_QUESTION}"
        ),
    ),
    2: dict(
        label="session2",
        title="Session 2 - after memory + new context",
        round_dir=Path("synthetic-data/round2"),
        user_message=(
            "Updated documents are mounted under /workspace/docs/round2/. Some may "
            "contradict what you learned before.\n"
            "1. Check your second brain first.\n"
            "2. Read the new documents.\n"
            "3. Reconcile conflicts and update memory, noting dates.\n"
            "4. Answer the question. If your answer differs from last time, lead with "
            "what changed and why.\n\n"
            f"QUESTION: {TEST_QUESTION}"
        ),
    ),
}

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("session", type=int, choices=sorted(SESSIONS))
    ap.add_argument("--tenant", default="default")
    a = ap.parse_args()
    run_brain_session(**SESSIONS[a.session], question=TEST_QUESTION, tenant=a.tenant)
