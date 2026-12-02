"""
Stretch S8: the "memory diff" view. Compares two memory snapshots saved by the
session scripts (outputs/memory_after_<label>.json) and prints what changed.

Usage:
    python memory_diff.py session1 session2
    OUTPUT_DIR=outputs/second_brain python memory_diff.py   # second-brain run
"""
import difflib
import json
import os
import sys
from pathlib import Path


def load(label: str) -> dict[str, str]:
    p = Path(os.environ.get("OUTPUT_DIR", "outputs")) / f"memory_after_{label}.json"
    if not p.exists():
        raise SystemExit(f"Missing {p}. Run that session first.")
    return json.loads(p.read_text())


def main() -> None:
    args = sys.argv[1:] + ["session1", "session2"][len(sys.argv) - 1:]
    a_label, b_label = args[0], args[1]
    a, b = load(a_label), load(b_label)
    added = sorted(set(b) - set(a))
    removed = sorted(set(a) - set(b))
    changed = sorted(p for p in set(a) & set(b) if a[p] != b[p])
    same = sorted(p for p in set(a) & set(b) if a[p] == b[p])

    print(f"Memory diff: {a_label} -> {b_label}")
    print(f"  +{len(added)} added   -{len(removed)} removed   ~{len(changed)} changed   ={len(same)} unchanged\n")
    for p in added:
        print(f"\033[32m+ ADDED   {p}\033[0m")
        for line in b[p].splitlines()[:12]:
            print(f"\033[32m    {line}\033[0m")
    for p in removed:
        print(f"\033[31m- REMOVED {p}\033[0m")
    for p in changed:
        print(f"\033[33m~ CHANGED {p}\033[0m")
        for line in difflib.unified_diff(a[p].splitlines(), b[p].splitlines(), lineterm="", n=1):
            if line.startswith(("---", "+++")):
                continue
            color = "32" if line.startswith("+") else "31" if line.startswith("-") else "90"
            print(f"\033[{color}m    {line}\033[0m")


if __name__ == "__main__":
    main()
