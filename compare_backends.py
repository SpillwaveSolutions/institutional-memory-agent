"""
Compare the Managed Agents memory store (outputs/) with the second brain
(outputs/second_brain/) on the same two sessions: judge scores, cost, tokens,
latency and what each backend left behind.

Run judge.py for both first (scripts/run_second_brain.sh does). Writes
outputs/second_brain/comparison.md.
"""
import argparse
import json
from pathlib import Path


def load(d: Path, name: str):
    p = d / name
    return json.loads(p.read_text()) if p.exists() else None


def score(judge, kind):
    if not judge:
        return "-"
    rows = [r for r in judge if (r["kind"] == "answer") == (kind == "answer")]
    return f"{sum(r['passed'] for r in rows)}/{len(rows)}" if rows else "-"


def cost(m):
    c = (m or {}).get("list_cost")
    return f"${int(c['amount_minor_units']) / 100:.2f}" if c else "-"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--tenant", default="default")
    a = ap.parse_args()
    base = Path("outputs")
    brain = base / ("second_brain" if a.tenant == "default" else f"second_brain-{a.tenant}")
    lines = [
        "# Memory store vs second brain",
        "",
        "| Session | Backend | Answer | Memory | Cost | Tokens in/out | Wall s | Memory ops | Concepts/files | Failed criteria |",
        "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for label in ("session1", "session2"):
        for name, d in (("memory store", base), ("second brain", brain)):
            m, j = load(d, f"metrics_{label}.json"), load(d, f"judge_{label}.json")
            mem = load(d, f"memory_after_{label}.json") or {}
            fails = ", ".join(r["id"] for r in (j or []) if not r["passed"]) or ("none" if j else "-")
            lines.append(
                f"| {label} | {name} | {score(j, 'answer')} | {score(j, 'memory')} | {cost(m)} | "
                f"{(m or {}).get('input_tokens', '-')}/{(m or {}).get('output_tokens', '-')} | "
                f"{(m or {}).get('wall_seconds', '-')} | {len((m or {}).get('memory_ops', []))} | {len(mem)} | {fails} |"
            )
    lines += ["", "## Second brain after session 2", ""]
    mem = load(brain, "memory_after_session2.json") or {}
    for path, text in mem.items():
        state = "superseded" if "truth_state: superseded" in text else "current"
        lines.append(f"- `{path}` ({state})")
    health = load(brain, "brain_health_session2.json")
    if health:
        v = health["validate"]
        lines += ["", f"PKC validate: ok={v.get('ok')}, errors={len(v.get('errors', []))}, "
                  f"warnings={len(v.get('warnings', []))}. Doctor: {health['doctor'].get('node_count')} nodes, "
                  f"{health['doctor'].get('edge_count')} edges."]
    out = brain / "comparison.md"
    out.write_text("\n".join(lines) + "\n")
    print("\n".join(lines))
    print(f"\nWrote {out}")


if __name__ == "__main__":
    main()
