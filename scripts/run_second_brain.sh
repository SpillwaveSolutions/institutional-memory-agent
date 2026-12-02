#!/usr/bin/env bash
# Second-brain variant of run_core.sh: sessions 1 and 2 with a PKC brain as memory,
# then judge both backends and print the comparison.
# Run from the repo root inside the venv:  bash scripts/run_second_brain.sh [tenant]
set -euo pipefail
cd "$(dirname "$0")/.."
TENANT="${1:-default}"
bash scripts/setup_second_brain.sh
python check_setup.py
[[ -f .brain_ids.json ]] || python create_agent_brain.py
python run_brain_session.py 1 --tenant "$TENANT"
python run_brain_session.py 2 --tenant "$TENANT"
OUT=outputs/second_brain; [[ "$TENANT" == default ]] || OUT="outputs/second_brain-$TENANT"
git -C "brains/$TENANT" log --stat --format='%n== %h %s' > "$OUT/brain_git_log.txt"
OUTPUT_DIR=outputs python judge.py session1 session2
OUTPUT_DIR="$OUT" python judge.py session1 session2
python compare_backends.py --tenant "$TENANT"
