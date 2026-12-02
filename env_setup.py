"""
Load the API key from the repo's .env file, whatever directory you run from.

Every script imports this first. Put your key in .env (gitignored):
    ANTHROPIC_API_KEY=sk-ant-...
A key already exported in your shell wins over .env.
"""
from __future__ import annotations

import os
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent
ENV_FILE = REPO_ROOT / ".env"


def load_env() -> None:
    try:
        from dotenv import load_dotenv
    except ImportError as exc:
        raise SystemExit("python-dotenv is missing. Run: pip install -r requirements.txt") from exc
    load_dotenv(ENV_FILE, override=False)


def require_api_key() -> str:
    load_env()
    key = os.environ.get("ANTHROPIC_API_KEY", "").strip()
    if not key or key.startswith("sk-ant-...") or key == "sk-ant-":
        raise SystemExit(
            f"No ANTHROPIC_API_KEY found. Copy .env.example to {ENV_FILE} and put your key in it:\n"
            "    cp .env.example .env\n"
            "    ANTHROPIC_API_KEY=sk-ant-..."
        )
    return key


load_env()
