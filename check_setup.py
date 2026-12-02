"""
Step 1 acceptance check from docs/plans/plan_2026-12-02_core-build.md.

    python check_setup.py

Checks: SDK version, .env present and gitignored, API key loads, the key works
(one models.list call), and the Managed Agents + memory store surfaces exist.
Never prints the key.
"""
import subprocess
import sys

from env_setup import ENV_FILE, REPO_ROOT, require_api_key

ok = True


def check(label: str, passed: bool, hint: str = "") -> None:
    global ok
    ok &= passed
    print(f"[{'PASS' if passed else 'FAIL'}] {label}" + (f"  -> {hint}" if hint and not passed else ""))


import anthropic  # noqa: E402

major = int(anthropic.__version__.split(".")[0])
check(f"anthropic SDK {anthropic.__version__} >= 2.16", (major, int(anthropic.__version__.split(".")[1])) >= (2, 16),
      "pip install -U -r requirements.txt inside the .venv")
check(".env exists", ENV_FILE.exists(), "cp .env.example .env and add your key")
ignored = subprocess.run(["git", "check-ignore", "-q", str(ENV_FILE)], cwd=REPO_ROOT).returncode == 0
check(".env is gitignored", ignored, "add .env to .gitignore")
tracked = subprocess.run(["git", "ls-files", "--error-unmatch", ".env"], cwd=REPO_ROOT,
                         capture_output=True).returncode == 0
check(".env is not tracked by git", not tracked, "git rm --cached .env")

try:
    require_api_key()
    check("ANTHROPIC_API_KEY loaded", True)
    client = anthropic.Anthropic()
    models = [m.id for m in client.models.list(limit=50)]
    check("API key works (models.list)", True)
    from create_agent import AGENT_MODEL
    check(f"agent model {AGENT_MODEL} available", AGENT_MODEL in models,
          "set AGENT_MODEL in .env to a model your workspace has")
    check("Managed Agents memory stores in SDK", hasattr(client.beta, "memory_stores"))
except SystemExit as e:
    check("ANTHROPIC_API_KEY loaded", False, str(e).splitlines()[0])
except anthropic.AuthenticationError:
    check("API key works (models.list)", False, "key rejected; check .env")

sys.exit(0 if ok else 1)
