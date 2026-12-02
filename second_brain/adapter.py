"""
Second-brain memory backend: a Project Knowledge Capture (PKC) bundle on disk.

The Managed Agents memory store is a flat folder the agent edits with file tools.
This adapter swaps it for Rick's second brain: an OKF knowledge graph written
with project-knowledge-capture's own helpers (typed concepts, typed edges,
catalogs, truth_state, WriteEvent provenance, secret scrubbing, validate and
doctor).

The agent never touches the files. It calls custom tools (see tools.py); this
process runs them on the host, against brains/<tenant>/, and the brain is a git
repo so every session is a commit you can diff, blame or revert.

PKC is not on PyPI. Point PKC_HOME at a checkout of
SpillwaveSolutions/project-knowledge-capture (scripts/setup_second_brain.sh
clones a pinned commit into .vendor/).
"""
from __future__ import annotations

import json
import os
import re
import subprocess
import sys
from pathlib import Path
from typing import Any

REPO_ROOT = Path(__file__).resolve().parent.parent
PKC_HOME = Path(os.environ.get("PKC_HOME", REPO_ROOT / ".vendor" / "project-knowledge-capture"))
PKC_SCRIPTS = PKC_HOME / "scripts"
if not (PKC_SCRIPTS / "pkc_common.py").is_file():
    raise SystemExit(
        f"project-knowledge-capture not found at {PKC_HOME}. Run: bash scripts/setup_second_brain.sh "
        "(or set PKC_HOME to your checkout)."
    )
sys.path.insert(0, str(PKC_SCRIPTS))

import pkc_common as pkc  # noqa: E402

BRAINS_ROOT = Path(os.environ.get("SECOND_BRAIN_ROOT", REPO_ROOT / "brains"))

# The PKC nouns this agent may write, and what each one is for in this domain.
CONCEPT_TYPES: dict[str, str] = {
    "DecisionRecord": "A policy or rule the company decided, with effective date, version and owner.",
    "Playbook": "A how-to: the current best answer to a recurring question (steps, people, timings).",
    "Reference": "Who's who: people in named roles, team structure, owners.",
    "Question": "An open question: an unverified or contradictory source that needs a human to decide.",
    "Discovery": "A short summary of a source document you read (what it says, its date and owner). Not the full text.",
}
EDGE_TYPES = ("supersedes", "documents", "owns", "related_to", "originates_from", "informs", "answers", "blocks")
# Concepts written by the agent live in these catalogs; everything else is PKC bookkeeping.
# PKC 0.10.1 ships Playbook and Reference schemas but no catalog directory for them,
# so register one here (an upstream gap, noted in the PR).
EXTRA_DIRS = {"Playbook": "playbooks", "Reference": "references"}
TYPE_DIR = {**pkc.TYPE_TO_DIR, **EXTRA_DIRS}
pkc.CATALOGS = tuple(pkc.CATALOGS) + tuple(d for d in EXTRA_DIRS.values() if d not in pkc.CATALOGS)
AGENT_DIRS = {TYPE_DIR[t] for t in CONCEPT_TYPES}
SAFE_SLUG = re.compile(r"^[a-z0-9][a-z0-9-]{0,79}$")


class BrainError(Exception):
    """A tool call the brain refused. The message goes back to the agent."""


class SecondBrain:
    def __init__(self, tenant: str = "default", *, author: str = "institutional-memory-agent") -> None:
        if not SAFE_SLUG.match(tenant):
            raise SystemExit(f"Bad tenant id {tenant!r}: use lowercase letters, digits and dashes.")
        self.tenant = tenant
        # Resolve symlinks (macOS /var -> /private/var) so _rel() matches _resolve().
        self.root = (BRAINS_ROOT / tenant).resolve()
        self.author = author
        self.ops: list[str] = []

    # ── lifecycle ────────────────────────────────────────────────────────

    def init(self) -> None:
        """Create the bundle (index, log, catalogs) and its git repo. Idempotent."""
        pkc.ensure_bundle(self.root, title=f"Institutional memory: {self.tenant}")
        if not (self.root / ".git").exists():
            self._git("init", "-q")
            self._git("add", "-A")
            self._git("commit", "-q", "-m", f"init second brain for tenant {self.tenant}")

    def exists(self) -> bool:
        return (self.root / "index.md").is_file()

    def commit(self, message: str) -> str | None:
        self._git("add", "-A")
        if not self._git("status", "--porcelain").strip():
            return None
        self._git("commit", "-q", "-m", message)
        return self._git("rev-parse", "--short", "HEAD").strip()

    def _git(self, *args: str) -> str:
        env = {**os.environ, "GIT_AUTHOR_NAME": self.author, "GIT_AUTHOR_EMAIL": "agent@localhost",
               "GIT_COMMITTER_NAME": self.author, "GIT_COMMITTER_EMAIL": "agent@localhost"}
        return subprocess.run(["git", "-C", str(self.root), *args], check=True, capture_output=True,
                              text=True, env=env).stdout

    # ── reads ────────────────────────────────────────────────────────────

    def concepts(self) -> list[Path]:
        return [p for p in pkc.iter_concepts(self.root)
                if p.relative_to(self.root).parts[0] in AGENT_DIRS and p.name != "index.md"]

    def overview(self) -> dict[str, Any]:
        """Progressive disclosure, level 1: one line per concept, no bodies."""
        rows = []
        for p in self.concepts():
            fm, _ = pkc.parse_frontmatter(p.read_text(encoding="utf-8"))
            rows.append({
                "path": self._rel(p),
                "type": fm.get("type"),
                "title": fm.get("title"),
                "description": fm.get("description"),
                "status": fm.get("status"),
                "truth_state": fm.get("truth_state", "current"),
                "effective_date": fm.get("effective_date"),
                "owner": fm.get("owner"),
            })
        return {"tenant": self.tenant, "concept_count": len(rows), "concepts": rows}

    def search(self, query: str, type_: str | None = None, limit: int = 8) -> dict[str, Any]:
        args = [query, "--bundle", str(self.root), "--json", "--limit", str(limit)]
        if type_:
            args += ["--type", type_]
        out = self._pkc("pkc_search.py", *args)
        res = json.loads(out)
        res["results"] = [r for r in res.get("results", []) if r["path"].split("/")[1] in AGENT_DIRS]
        res["count"] = len(res["results"])
        return res

    def read(self, path: str) -> str:
        p = self._resolve(path)
        if not p.is_file():
            raise BrainError(f"No concept at {path}. Call brain_overview to see what exists.")
        return p.read_text(encoding="utf-8")

    BOOKKEEPING = ("last_verified", "timestamp", "author", "tags", "verified", "status")

    def read_clean(self, path: str) -> str:
        """Concept with bookkeeping frontmatter stripped, so the agent can't quote it as a fact."""
        fm, body = pkc.parse_frontmatter(self.read(path))
        keep = {k: v for k, v in fm.items() if k not in self.BOOKKEEPING}
        if keep.get("owner"):
            keep["policy_owner_field"] = keep.pop("owner")
        return pkc.dump_frontmatter(keep) + "\n" + body

    def context_pack(self) -> str:
        """Every current concept in full plus a one-line list of superseded ones (one round trip)."""
        current, history = [], []
        for p in self.concepts():
            text = p.read_text(encoding="utf-8")
            fm, _ = pkc.parse_frontmatter(text)
            if fm.get("truth_state", "current") == "superseded":
                history.append(f"- {self._rel(p)}: {fm.get('title')} (SUPERSEDED by {fm.get('superseded_by')}; "
                               f"history only, not current)")
            else:
                current.append(f"===== {self._rel(p)} =====\n{text}")
        return ("# CURRENT concepts\n\n" + "\n\n".join(current)
                + "\n\n# SUPERSEDED concepts (history only)\n" + ("\n".join(history) or "(none)"))

    # ── writes ───────────────────────────────────────────────────────────

    def write(self, *, type: str, slug: str, title: str, description: str, body: str,
              source: str, effective_date: str | None = None, owner: str | None = None,
              status: str = "current", verified: bool = True,
              links: list[dict[str, str]] | None = None) -> dict[str, Any]:
        if type not in CONCEPT_TYPES:
            raise BrainError(f"type must be one of {sorted(CONCEPT_TYPES)}")
        if not SAFE_SLUG.match(slug):
            raise BrainError("slug must be lowercase letters, digits and dashes, max 80 chars")
        rel = f"{TYPE_DIR[type]}/{slug}.md"
        # NEVER-remember rule enforced in code, not only in the prompt: tokens, keys, emails are redacted.
        body, scrubbed = pkc.scrub_text(body)
        description, scrubbed_d = pkc.scrub_text(description)
        fm: dict[str, Any] = {
            "type": type,
            "title": title,
            "description": description,
            "status": status,
            "truth_state": "current",
            "verified": verified,
            "source": source,
            "last_verified": pkc.utc_now()[:10],
            "tags": ["institutional-memory", type.lower()],
        }
        if effective_date:
            fm["effective_date"] = effective_date
        if owner:
            fm["owner"] = owner
        edge_list = self._check_links(links or [])
        if edge_list:
            fm["links"] = edge_list
        existing = (self.root / rel).is_file()
        if existing:
            old_fm, _ = pkc.parse_frontmatter((self.root / rel).read_text(encoding="utf-8"))
            if old_fm.get("truth_state") == "superseded":
                raise BrainError(f"/{rel} is superseded. Write the current version under a new slug instead.")
            if not edge_list and old_fm.get("links"):
                fm["links"] = old_fm["links"]  # keep edges on an in-place update
        path, action = pkc.write_knowledge(self.root, rel, fm, f"# {title}\n\n{body.strip()}\n",
                                           author=self.author, merge=True)
        if action == "refused":  # PKC's truth_state barrier
            raise BrainError(f"/{rel} is superseded/archived; PKC refused the write.")
        pkc.refresh_catalog_index(self.root, TYPE_DIR[type])
        pkc.append_log(self.root, f"{pkc.utc_now()}: {action} {type} /{rel} ({self.author})")
        self.ops.append(f"brain_write {action} /{rel}")
        result = {"path": f"/{rel}", "action": action}
        if scrubbed or scrubbed_d:
            result["redacted"] = sorted(set(scrubbed) | set(scrubbed_d))
        return result

    def supersede(self, *, old_path: str, new_path: str, reason: str) -> dict[str, Any]:
        old, new = self._resolve(old_path), self._resolve(new_path)
        for p, name in ((old, old_path), (new, new_path)):
            if not p.is_file():
                raise BrainError(f"No concept at {name}")
        if old == new:
            raise BrainError("old_path and new_path are the same concept. Update it in place with brain_write.")
        text = old.read_text(encoding="utf-8")
        fm, body = pkc.parse_frontmatter(text)
        fm.update({"truth_state": "superseded", "status": "superseded",
                   "superseded_by": self._rel(new), "superseded_reason": reason})
        if "> **Superseded**" not in body:
            body = f"> **Superseded** by [{self._rel(new)}]({self._rel(new)}): {reason}\n\n" + body
        old.write_text(pkc.dump_frontmatter(fm) + "\n" + body.rstrip() + "\n", encoding="utf-8")
        pkc.add_typed_link(new, self._rel(old), "supersedes")
        for d in {old.parent.name, new.parent.name}:
            pkc.refresh_catalog_index(self.root, d)
        pkc.append_log(self.root, f"{pkc.utc_now()}: {self._rel(new)} supersedes {self._rel(old)} ({reason})")
        self.ops.append(f"brain_supersede {self._rel(old)} -> {self._rel(new)}")
        return {"superseded": self._rel(old), "by": self._rel(new)}

    def flag(self, *, slug: str, title: str, question: str, source: str,
             conflicts_with: list[str] | None = None) -> dict[str, Any]:
        links = [{"target": c, "rel": "related_to"} for c in (conflicts_with or [])]
        body = (f"## Question\n\n{question}\n\n## Source\n\n{source} (UNVERIFIED: not applied to memory)\n\n"
                "## Resolution\n\n_Open. A named owner must confirm before anything changes._")
        return self.write(type="Question", slug=slug, title=title, description=f"UNVERIFIED: {title}",
                          body=body, source=source, status="open", verified=False, links=links)

    # ── health (the deterministic half of the curator) ──────────────────

    def validate(self) -> dict[str, Any]:
        return json.loads(self._pkc("pkc_validate.py", "--bundle", str(self.root), "--json", check=False))

    def doctor(self) -> dict[str, Any]:
        return json.loads(self._pkc("pkc_doctor.py", "--bundle", str(self.root), "--json", check=False))

    def snapshot(self) -> dict[str, str]:
        """{path: content} for agent-written concepts, same shape as the memory-store snapshot."""
        return {self._rel(p): p.read_text(encoding="utf-8") for p in sorted(self.concepts())}

    # ── helpers ──────────────────────────────────────────────────────────

    def _pkc(self, script: str, *args: str, check: bool = True) -> str:
        r = subprocess.run([sys.executable, str(PKC_SCRIPTS / script), *args], capture_output=True, text=True)
        if check and r.returncode != 0:
            raise BrainError(f"{script} failed: {r.stderr.strip()[-500:]}")
        return r.stdout

    def _rel(self, p: Path) -> str:
        return "/" + p.relative_to(self.root).as_posix()

    def _resolve(self, path: str) -> Path:
        p = (self.root / path.lstrip("/")).resolve()
        if self.root.resolve() not in p.parents:
            raise BrainError("path must be inside the brain, like /decisions/prod-access.md")
        return p

    def _check_links(self, links: list[dict[str, str]]) -> list[dict[str, str]]:
        out = []
        for link in links:
            rel, tgt = link.get("rel", "related_to"), link.get("target", "")
            if rel not in EDGE_TYPES:
                raise BrainError(f"link rel must be one of {EDGE_TYPES}")
            if not self._resolve(tgt).is_file():
                raise BrainError(f"link target {tgt} does not exist yet; write it first")
            out.append({"target": self._rel(self._resolve(tgt)), "rel": rel})
        return out
