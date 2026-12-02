# Recall: web UI for the Institutional Memory Agent

A Next.js app on Vercel that drives the same Managed Agent, environment and memory
store as the Python scripts in the repo root. The AI SDK (`useChat` + UI message
streams) renders the agent; AI Elements supplies the chat, tool and file-tree
components. Vercel's own Managed Agents guides don't use the AI SDK, so
`src/lib/bridge.ts` translates session events into AI SDK stream parts.

## What it shows

- **Chat**: pick the docs for a new session (Round 1, 2, 3 or memory only), ask, and watch
  the agent check memory, read the docs and answer. Its steps collapse into one row, and
  memory writes are highlighted.
- **Memory panel**: live file tree with version counts, plus a diff of every memory the
  current session created or updated (from the memory store's version history, filtered
  by session). This is the "memory you can audit" beat.
- **Compare sessions**: two sessions' final answers side by side, with cost and time.
- **Sessions sidebar**: every session on the memory store, including CLI runs. Click one
  to replay its transcript from the event log (no database).

## Run it

```bash
cd web
npm install
cp .env.example .env.local   # fill in the four values
npm run dev
```

Get the IDs from the repo root after `python create_agent.py`:
`cat ../.agent_id ../.environment_id ../.memory_store_id`.
Set `RECALL_MOCK=1` to run a scripted, offline session 2 with no API calls (UI work or a
demo fallback).

## Second-brain backend

Set `MEMORY_BACKEND=second_brain` to run the same UI on Rick's second brain (a
project-knowledge-capture bundle in `../brains/<tenant>/`) instead of the memory store.
The chat route answers the agent's `brain_*` custom tools by calling
`python -m second_brain.cli`, commits the brain once per turn (tagged with the session),
and the memory panel reads files, per-session diffs and a **Graph** tab (typed concepts,
superseded ones struck through, `supersedes` edges) from the brain's git history.
Runs locally or in the desktop app; not on Vercel (it needs Python and a writable brain).

## Deploy on Vercel

Import the repo, set **Root Directory** to `web`, keep "Include files outside the root
directory" on (the app reads `../synthetic-data`), and add the env vars above as
server-side variables. `/api/chat` sets `maxDuration = 300` for long turns.

## How it maps to Managed Agents

| UI | API |
| --- | --- |
| New session | `beta.sessions.create` with the memory store (read_write) and the round's docs via the Files API |
| Streaming answer | `beta.sessions.events.stream` with `event_deltas` (opened before `events.send`) |
| Stop button | `user.interrupt` event |
| Steps and memory writes | `agent.tool_use` / `agent.tool_result` events, paths under `/mnt/memory` |
| Memory diff | `beta.memoryStores.memoryVersions.list({ session_id })` |
| Transcript replay | `beta.sessions.events.list` run back through the same mapper |
| Cost | `session.usage.list_cost` |

`src/components/ai-elements` and `src/components/ui` are vendored from
[vercel/ai-elements](https://github.com/vercel/ai-elements) (Apache-2.0, see LICENSE there).
