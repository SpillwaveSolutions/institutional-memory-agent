#!/usr/bin/env bash
# Core build, steps 3-6 of docs/plans/plan_2026-12-02_core-build.md.
# Run from the repo root inside the venv:  bash scripts/run_core.sh
# Creates a new agent + empty memory store when no .agent_id exists or FRESH=1.
# Session 1 refuses to run against a non-empty store unless FRESH=1, so a rerun can't spoil the baseline.
set -euo pipefail
cd "$(dirname "$0")/.."

python check_setup.py

if [[ "${FRESH:-}" == "1" || ! -f .agent_id ]]; then
  export FRESH=1
  echo -e "\n=== Step 3: create agent, environment, memory store ==="
  python create_agent.py
fi

echo -e "\n=== Step 4: session 1 (baseline, round 1 docs) ==="
python run_session_1.py
python inspect_memory.py

echo -e "\n=== Step 5: session 2 (round 2 docs contradict round 1) ==="
python run_session_2.py
python inspect_memory.py --full

echo -e "\n=== Step 6: compare ==="
bash scripts/compare.sh
