# Second brain as the memory store

The core build gives the agent a **Managed Agents memory store** mounted at
`/mnt/memory/`. This variant swaps it for Rick's **second brain**: a
[project-knowledge-capture](https://github.com/SpillwaveSolutions/project-knowledge-capture)
(PKC) bundle in the [OKF](https://github.com/SpillwaveSolutions/okf-plugin) format.
Same model (Sonnet 5.5), same sandbox, same round 1 and round 2 docs, same question,
same judge. Only the memory changes.

## How it works

```mermaid
flowchart LR
  subgraph Anthropic["Managed Agents session (sandbox, no memory mount)"]
    A[Agent, Sonnet 5.5] -->|reads| D[/workspace/docs/roundN]
  end
  A -- agent.custom_tool_use --> H[Host: second_brain/tools.py]
  H -- user.custom_tool_result --> A
  H --> P[PKC helpers: write_knowledge, scrub_text,<br/>add_typed_link, catalogs, log]
  P --> B[(brains/&lt;tenant&gt;/ : OKF Markdown + git)]
  B --> V[pkc_validate + pkc_doctor after each session]
```

Six custom tools replace the file tools the agent used on `/mnt/memory/`:

| Tool | What it does |
| --- | --- |
| `brain_overview` | One line per concept (type, title, description, truth_state, effective date, owner). No bodies. Progressive disclosure, level 1. |
| `brain_search` | `pkc_search.py` full-text search (SQLite FTS5 index, rg, scan). |
| `brain_read` | One concept by path. |
| `brain_write` | Create or update one typed concept in place, through PKC's `write_knowledge` (merge, truth_state barrier, author stamp, WriteEvent provenance). Bodies and descriptions go through `scrub_text` first. |
| `brain_supersede` | Marks the old concept `truth_state: superseded`, adds a `supersedes` edge from the new one. History stays. |
| `brain_flag` | Records an unverified source as an open `Question`, linked to what it contradicts, without changing memory. |

Concept types the agent may write: `DecisionRecord` (policies), `Playbook` (best
answer to a recurring question), `Reference` (people in roles), `Discovery` (a
short summary of a source doc) and `Question` (open, unverified).

Each tenant gets its own brain (`brains/<tenant>/`), and each brain is its own git
repo. Every session ends with `pkc_validate`, `pkc_doctor` and a commit, so memory
changes are diffable, blameable and revertable.

## Results

Run on 2026-12-02. Sonnet 5.5 is the agent and Opus 5.5 is the judge, with one judge sample per criterion. Source: [`outputs/second_brain/comparison.md`](../outputs/second_brain/comparison.md).

| Session | Backend | Answer | Memory | Cost | Output tokens | Wall s | Memory ops | Concepts/files |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | memory store | 5/6 | 3/3 | $0.07 | 2928 | 30.9 | 6 | 4 |
| 1 | second brain | 5/6 | 3/3 | $0.08 | 3202 | 31.4 | 5 | 4 |
| 2 | memory store | 9/9 | 4/4 | $0.07 | 3605 | 29.8 | 6 | 4 |
| 2 | second brain | 9/9 | 4/4 | $0.07 | 4010 | 96.8 | 10 | 6 |

- **Quality is a tie.** Both backends miss only `s1_no_invention` in session 1: both answers add urgent-exception steps that the round 1 docs don't contain. On this scenario the judge can't tell the backends apart.
- **What differs is the shape of memory.** After session 2 the brain has 6 typed concepts and 14 edges. The January policy is `/decisions/prod-access-policy-2026-01.md`, marked `truth_state: superseded`, and a `supersedes` edge points to it from `/decisions/prod-access-policy-2026-05.md`. The FAQ playbook and the people reference were updated in place. PKC validate reports ok with 0 errors (its 8 warnings are the WriteEvent `description` gap below). The memory store also passed `m2_in_place`, but it did so in prose inside `policies/prod-access.md`.
- **Session 2 took 3x the wall time** (96.8 s against 29.8 s) for the same cost. It made 10 brain calls, each an event round trip to the host, and the agent read every concept one by one. Batching reads (`brain_read` taking a list) or a `brain_context` pack tool would cut that.
- Session 2 tool trace: overview, 4 reads, write new policy, supersede old, update playbook, update people, write a round 2 discovery.
- The graph itself is in [`outputs/second_brain/brain_snapshot/`](../outputs/second_brain/brain_snapshot/), and the per-session commits are in [`brain_git_log.txt`](../outputs/second_brain/brain_git_log.txt).

## Tradeoffs

### What the second brain buys

- **Supersession is structure, not prose.** The old policy is not overwritten or
  duplicated; it is `truth_state: superseded` with a typed `supersedes` edge and a
  reason. That is exactly the judge's `m2_in_place` criterion, and it is enforced:
  PKC refuses a `current` write to a superseded concept.
- **The NEVER list is enforced in code.** `scrub_text` redacts API keys, tokens and
  emails on every write, whatever the prompt says. The memory store relies on the
  prompt alone.
- **Provenance.** Every write is stamped with the session that made it and leaves a
  `WriteEvent` node, and every session is a git commit. "Whoever can write the memory
  file edits the system prompt" becomes auditable.
- **Per-tenant memory (stretch S5)** is a directory and a flag (`--tenant`), with no
  shared index across tenants.
- **Curator (stretch S2), deterministic half for free.** `pkc_validate` and
  `pkc_doctor` run after every session with no model call: broken links, stale
  concepts, thin nodes. An LLM curator then only does judgment work.
- **Growing doc sets.** The agent starts from an index and search, not a recursive
  listing of every file, so the start-of-session cost grows with what is relevant
  rather than with the size of memory.
- **Portable.** The same brain is readable by Claude Code, Codex and Grok Build with
  the PKC plugin, and by a human in any Markdown viewer.

### What it costs

- **The host must stay up.** Custom tools run in the client process. If the client
  dies mid-session the agent waits on `requires_action`. The memory store needs no
  client at all, so it suits scheduled or webhook-driven sessions better.
- **More round trips, slower sessions.** Each memory call is an event round trip to
  the host instead of a local file op in the sandbox. Measured: session 2 took 96.8 s
  against 29.8 s for the memory store, at the same token cost.
- **One more dependency.** PKC is not on PyPI; `scripts/setup_second_brain.sh` pins a
  commit into `.vendor/`.
- **Two upstream gaps in PKC 0.10.1.** `Playbook` and `Reference` have schemas but no
  catalog directory (the adapter registers `playbooks/` and `references/`), and
  `WriteEvent` nodes have no `description`, so validate warns on each one.
- **Tool surface to design.** The memory store gets "files" for free. Here the tool
  schemas are the API, and the prompt has to teach the agent which type to pick.

- **No quality win on this scenario.** The judge scored both backends the same. The
  benefits above are operational (audit, tenancy, enforcement), not better answers. A
  harder scenario (session 3 adversarial, many rounds, many tenants) is where they
  should show.

### When to use which

Use the memory store for a single-tenant agent that runs unattended and needs no
audit trail. Use the second brain when memory is shared with people and other
agents, must be audited or reverted, is split by tenant, or needs typed
supersession that a judge or a reviewer can check mechanically.
