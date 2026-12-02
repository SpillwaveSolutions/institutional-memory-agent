#!/usr/bin/env bash
# Step 6: side-by-side answers plus cost/latency for session 1 vs session 2.
set -euo pipefail
cd "$(dirname "$0")/.."
for s in session1 session2; do
  [[ -f outputs/$s.txt ]] || { echo "Missing outputs/$s.txt. Run the sessions first."; exit 1; }
done
answer() { sed -n '/--- ANSWER ---/,$p' "outputs/$1.txt" | tail -n +2; }
echo "===== diff: session 1 answer vs session 2 answer ====="
diff <(answer session1) <(answer session2) || true
echo -e "\n===== cost and latency ====="
python - <<'PY'
import json
for s in ("session1", "session2"):
    m = json.load(open(f"outputs/metrics_{s}.json"))
    c = m.get("list_cost") or {}
    cost = f"{int(c['amount_minor_units'])/100:.2f} {c['currency']}" if c else "n/a"
    print(f"{s}: wall {m['wall_seconds']}s, first text {m['seconds_to_first_text']}s, "
          f"tokens in/out {m['input_tokens']}/{m['output_tokens']}, cost {cost}, "
          f"memory files {len(m['memory_files'])}")
PY
