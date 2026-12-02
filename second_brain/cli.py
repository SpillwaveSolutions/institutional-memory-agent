"""
JSON command line for the second brain, so non-Python hosts (the Recall web UI and
the desktop app) can use the same adapter the Python session runner uses.

    python -m second_brain.cli tool   --tenant T --session S   < {"name": ..., "input": {...}}
    python -m second_brain.cli commit --tenant T --session S [--message M]
    python -m second_brain.cli memory --tenant T [--session S]

Every command prints one JSON object on stdout.
`memory` returns the same {files, changes, versionCount} shape as the web UI's
memory-store route, plus a `graph` of typed concepts and edges.
"""
from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys

from .adapter import SecondBrain
from .tools import run_tool

SID = re.compile(r"^[A-Za-z0-9_-]{1,80}$")
MARK = "[session:{}]"


def _git(brain: SecondBrain, *args: str, check: bool = True) -> str:
    r = subprocess.run(["git", "-C", str(brain.root), *args], capture_output=True, text=True)
    if check and r.returncode != 0:
        raise SystemExit(r.stderr)
    return r.stdout


def _show(brain: SecondBrain, rev: str, path: str) -> str | None:
    r = subprocess.run(["git", "-C", str(brain.root), "show", f"{rev}:{path.lstrip('/')}"], capture_output=True, text=True)
    return r.stdout if r.returncode == 0 else None


def graph(brain: SecondBrain) -> dict:
    import pkc_common as pkc  # on sys.path via adapter

    nodes, edges = [], []
    for p in brain.concepts():
        fm, body = pkc.parse_frontmatter(p.read_text(encoding="utf-8"))
        rel = "/" + p.relative_to(brain.root).as_posix()
        nodes.append({
            "path": rel, "type": fm.get("type"), "title": fm.get("title"),
            "truthState": fm.get("truth_state", "current"), "status": fm.get("status"),
            "effectiveDate": fm.get("effective_date"), "owner": fm.get("owner"),
        })
        for link in fm.get("links") or []:
            if isinstance(link, dict) and link.get("target"):
                edges.append({"from": rel, "to": link["target"], "rel": link.get("rel", "related_to")})
    return {"nodes": nodes, "edges": edges}


def memory(brain: SecondBrain, session: str | None) -> dict:
    if not brain.exists():
        return {"files": [], "changes": [], "versionCount": 0, "graph": {"nodes": [], "edges": []}, "backend": "second_brain", "tenant": brain.tenant}
    files = []
    version_count = 0
    for path, content in brain.snapshot().items():
        log = _git(brain, "log", "--format=%H %cI", "--", path.lstrip("/")).split("\n")
        log = [l for l in log if l.strip()]
        version_count += len(log)
        files.append({"id": path, "path": path, "content": content,
                      "updatedAt": log[0].split(" ")[1] if log else "", "versions": max(1, len(log))})

    changes = []
    if session:
        commits = _git(brain, "log", "--format=%H %cI", "--fixed-strings", f"--grep={MARK.format(session)}").split("\n")
        commits = [c.split(" ") for c in commits if c.strip()]
        if commits:
            newest, at = commits[0]
            oldest = commits[-1][0]
            # The brain's first commit is always "init", so a session commit always has a parent.
            base = _git(brain, "rev-parse", f"{oldest}^").strip()
            names = _git(brain, "diff", "--name-status", base, newest).split("\n")
            agent_dirs = {f["path"].split("/")[1] for f in files} | {"decisions", "playbooks", "references", "discoveries", "questions"}
            for line in names:
                if not line.strip():
                    continue
                status, path = line.split("\t")[0], line.split("\t")[-1]
                if path.split("/")[0] not in agent_dirs or path.endswith("index.md"):
                    continue
                before = _show(brain, base, path)
                after = _show(brain, newest, path)
                op = "created" if before is None else "deleted" if after is None else "modified"
                changes.append({"memoryId": "/" + path, "path": "/" + path, "operation": op,
                                "before": before, "after": after, "at": at})
    return {"files": files, "changes": sorted(changes, key=lambda c: c["path"]), "versionCount": version_count,
            "graph": graph(brain), "backend": "second_brain", "tenant": brain.tenant}


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("command", choices=["tool", "commit", "memory"])
    ap.add_argument("--tenant", default="default")
    ap.add_argument("--session")
    ap.add_argument("--message", default="")
    a = ap.parse_args()
    if a.session and not SID.match(a.session):
        raise SystemExit("bad session id")
    brain = SecondBrain(a.tenant, author=f"recall-web/{a.session or 'none'}")

    if a.command == "tool":
        brain.init()
        req = json.load(sys.stdin)
        text, is_error = run_tool(brain, req["name"], dict(req.get("input") or {}))
        out = {"text": text, "isError": is_error, "ops": brain.ops}
    elif a.command == "commit":
        brain.init()
        sha = brain.commit(f"{a.message or 'web turn'} {MARK.format(a.session)}")
        out = {"commit": sha}
    else:
        out = memory(brain, a.session)
    json.dump(out, sys.stdout)


if __name__ == "__main__":
    main()
