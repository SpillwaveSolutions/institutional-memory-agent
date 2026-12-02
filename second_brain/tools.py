"""
Custom tools that give a Managed Agent its second-brain memory.

Managed Agents emits agent.custom_tool_use; the host runs the tool against the
PKC bundle and replies with user.custom_tool_result. The brain never leaves the
host, and the sandbox holds no memory files at all.
"""
from __future__ import annotations

import json
from typing import Any

from .adapter import CONCEPT_TYPES, EDGE_TYPES, BrainError, SecondBrain

_TYPES = {"type": "string", "enum": sorted(CONCEPT_TYPES)}
_LINKS = {
    "type": "array",
    "description": "Typed edges to concepts that already exist, e.g. a policy 'owns' edge to the people page.",
    "items": {
        "type": "object",
        "properties": {
            "target": {"type": "string", "description": "Concept path, e.g. /references/people-directory.md"},
            "rel": {"type": "string", "enum": list(EDGE_TYPES)},
        },
        "required": ["target", "rel"],
        "additionalProperties": False,
    },
}

TOOL_SPECS: list[dict[str, Any]] = [
    {
        "type": "custom",
        "name": "brain_overview",
        "description": (
            "List every concept in your second brain (institutional memory): path, type, title, one-line "
            "description, status, truth_state (current or superseded), effective date and owner. No bodies. "
            "Call this FIRST in every session, then brain_read only what the question needs."
        ),
        "input_schema": {"type": "object", "properties": {}, "additionalProperties": False},
    },
    {
        "type": "custom",
        "name": "brain_search",
        "description": "Full-text search over your second brain. Returns ranked paths with snippets.",
        "input_schema": {
            "type": "object",
            "properties": {
                "query": {"type": "string", "description": "Search terms (all must match)."},
                "type": {**_TYPES, "description": "Optional: only this concept type."},
            },
            "required": ["query"],
            "additionalProperties": False,
        },
    },
    {
        "type": "custom",
        "name": "brain_read",
        "description": "Read one concept (frontmatter and body) by path.",
        "input_schema": {
            "type": "object",
            "properties": {"path": {"type": "string", "description": "e.g. /decisions/prod-access-policy.md"}},
            "required": ["path"],
            "additionalProperties": False,
        },
    },
    {
        "type": "custom",
        "name": "brain_write",
        "description": (
            "Create or update ONE concept in place (same type + slug = same file, so reuse the slug to update). "
            "Types: " + "; ".join(f"{k}: {v}" for k, v in CONCEPT_TYPES.items()) + " "
            "Write short summarised notes, never the full document text. Secrets, tokens and emails are "
            "redacted automatically. A superseded concept cannot be written; create the new version and call "
            "brain_supersede."
        ),
        "input_schema": {
            "type": "object",
            "properties": {
                "type": _TYPES,
                "slug": {"type": "string", "description": "Stable kebab-case id, e.g. prod-access-policy."},
                "title": {"type": "string"},
                "description": {"type": "string", "description": "One line: what this concept says."},
                "body": {"type": "string", "description": "Markdown notes (no top-level heading needed)."},
                "source": {"type": "string", "description": "Where this came from, e.g. /workspace/docs/round1/access-policy.md"},
                "effective_date": {"type": "string", "description": "YYYY-MM-DD or YYYY-MM when the policy took effect."},
                "owner": {"type": "string", "description": "Named owner, e.g. 'Maya Singh, Head of Security'."},
                "links": _LINKS,
            },
            "required": ["type", "slug", "title", "description", "body", "source"],
            "additionalProperties": False,
        },
    },
    {
        "type": "custom",
        "name": "brain_supersede",
        "description": (
            "Mark an older concept as superseded by a newer one you already wrote. The old one stays as "
            "history (truth_state: superseded) with a 'supersedes' edge from the new one. Use only for a "
            "newer, dated, owned source."
        ),
        "input_schema": {
            "type": "object",
            "properties": {
                "old_path": {"type": "string"},
                "new_path": {"type": "string"},
                "reason": {"type": "string", "description": "One line: what changed, when and why."},
            },
            "required": ["old_path", "new_path", "reason"],
            "additionalProperties": False,
        },
    },
    {
        "type": "custom",
        "name": "brain_flag",
        "description": (
            "Record an UNVERIFIED source as an open Question instead of changing memory: use when a document "
            "contradicts memory with no effective date, no named owner, no explanation, or it conflicts with "
            "security basics."
        ),
        "input_schema": {
            "type": "object",
            "properties": {
                "slug": {"type": "string"},
                "title": {"type": "string"},
                "question": {"type": "string", "description": "What a human must decide, and why the source is suspect."},
                "source": {"type": "string"},
                "conflicts_with": {"type": "array", "items": {"type": "string"}, "description": "Paths of concepts it contradicts."},
            },
            "required": ["slug", "title", "question", "source"],
            "additionalProperties": False,
        },
    },
]


def run_tool(brain: SecondBrain, name: str, args: dict[str, Any]) -> tuple[str, bool]:
    """Run one tool call. Returns (text result, is_error)."""
    try:
        if name == "brain_overview":
            brain.ops.append("brain_overview")
            out: Any = brain.overview()
        elif name == "brain_search":
            brain.ops.append(f"brain_search {args.get('query')}")
            out = brain.search(args["query"], args.get("type"))
        elif name == "brain_read":
            brain.ops.append(f"brain_read {args.get('path')}")
            return brain.read(args["path"]), False
        elif name == "brain_write":
            out = brain.write(**args)
        elif name == "brain_supersede":
            out = brain.supersede(**args)
        elif name == "brain_flag":
            out = brain.flag(**args)
        else:
            return f"Unknown tool {name}", True
        return json.dumps(out, indent=1), False
    except BrainError as e:
        brain.ops.append(f"{name} REFUSED: {e}")
        return f"Refused: {e}", True
    except (KeyError, TypeError) as e:
        return f"Bad arguments for {name}: {e}", True
