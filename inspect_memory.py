"""
List every memory in the agent's memory store, with content previews.
The "third terminal" in the demo.

Usage:
    python inspect_memory.py              # previews
    python inspect_memory.py --full       # full content
"""
import sys

from anthropic import Anthropic

from common import require_ids, snapshot_memory


def main() -> None:
    store_id = require_ids()["memory_store_id"]
    full = "--full" in sys.argv
    snap = snapshot_memory(Anthropic(), store_id)  # all pages, sorted by path
    print(f"Memory store: {store_id}\n" + "=" * 60)
    if not snap:
        print("(memory store is empty - has run_session_1.py been run?)")
        return
    for path, content in snap.items():
        print(f"\n--- {path}  ({len(content)} chars) ---")
        print(content if full else content[:400] + ("..." if len(content) > 400 else ""))


if __name__ == "__main__":
    main()
