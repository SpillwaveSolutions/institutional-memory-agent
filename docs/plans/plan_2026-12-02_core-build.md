# Plan: Institutional Memory Agent, core build (non-bonus items)

**Date:** 2026-12-02 (Partner Basecamp, Day 2 hackathon)
**Scope:** The required path only: setup, scenario card, create the agent, session 1, session 2, compare, and the two-minute demo. Stretch tiers (curator, adversarial round, recall session, per-tenant memory, memory diff, judge) are out of scope here. They are already in the repo as bonus work.
**Time box:** 60 minutes total. The core build should be done by minute 35, leaving time for rehearsal.
**Repo:** `SpillwaveSolutions/institutional-memory-agent`

## Goal and definition of done

Run the same question in two sessions against one Managed Agent with one persistent memory store. The round 2 docs contradict round 1. The session 2 answer must visibly improve:

1. It acknowledges the conflict and leads with what changed.
2. It reflects the newer information (the 2026-05-15 policy and the May 2026 re-org).
3. It references what it learned in session 1, using its memory store.

We then show both answers side by side and open the memory store live.

## Architecture (what is already in the code)

| Piece | Where | Notes |
| --- | --- | --- |
| Agent | `create_agent.py` | `client.beta.agents.create`, model `claude-sonnet-5-5` (override with `AGENT_MODEL`), `agent_toolset_20260401` with web tools off, memory protocol in the system prompt |
| Environment | `create_agent.py` | `client.beta.environments.create`, cloud, `limited` networking with no hosts, so the sandbox is offline |
| Memory store | `create_agent.py` | `client.beta.memory_stores.create(name="institutional-memory")`, mounted at `/mnt/memory/institutional-memory/` in every session |
| Docs | `common.upload_round` | Files API `client.files.upload`, each file mounted at `/workspace/docs/<round>/<file>` as a `file` resource |
| Session runner | `common.run_session` | `client.beta.sessions.create` with memory_store (read_write) and file resources. Streams first, then sends `user.message`, and stops on `session.status_idle` |
| Outputs | `outputs/` | `<label>.txt` answer, `memory_after_<label>.json` store snapshot, `metrics_<label>.json` tokens, cost, and latency |
| Inspect | `inspect_memory.py` | Lists every memory with previews, or the full content with `--full` |

IDs persist in `.agent_id`, `.environment_id`, and `.memory_store_id`, all gitignored.

## Team roles

| Role | Owner | Responsibility |
| --- | --- | --- |
| Driver | Rick | Runs the scripts on one laptop, owns the API key, and shares the screen |
| Scenario and docs | teammate A | Confirms Card A data and sanity-checks round1 versus round2 |
| Reviewer | teammate B | Reads session outputs against the acceptance checks below |
| Demo lead | teammate C | Owns the two-minute script and the three-terminal layout |
| Timekeeper and notes | teammate D | Calls time boxes and records issues in the planning-board ticket |

Teammates are lovelytics-tito, hartmamt, CptnKirk, and maxsheahan. Assign A to D at the table.

## Timeline

| Minutes | Step | Owner |
| --- | --- | --- |
| 0-5 | 1. Setup | Driver |
| 5-8 | 2. Scenario card | Scenario |
| 8-12 | 3. Create agent | Driver |
| 12-20 | 4. Session 1 and inspect memory | Driver, Reviewer |
| 20-30 | 5. Session 2 and inspect memory | Driver, Reviewer |
| 30-35 | 6. Compare | Reviewer |
| 35-45 | 7. Demo prep and rehearsal | Demo lead |
| 45-60 | Buffer, with optional bonus items (judge, memory diff) if all checks pass | All |

## Step 1. Setup (0-5 min)

**Files:** `requirements.txt`, `.env.example`, `.env` (local only, never committed), `env_setup.py` (loads `.env` for every script), `check_setup.py`

```bash
git clone https://github.com/SpillwaveSolutions/institutional-memory-agent.git
cd institutional-memory-agent
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env        # paste the team workspace key as ANTHROPIC_API_KEY=...
python check_setup.py      # all lines must say PASS
```

One-shot alternative for steps 3-6: `bash scripts/run_core.sh`.

**Acceptance:**
- The SDK version is 2.16.0 or later. Older SDKs such as 0.36 have no `beta.memory_stores`.
- `.env` exists, and `git status` does not list it, because `.gitignore` covers it.

**Risks:** The system Python has an old `anthropic`, so always use the venv. Never paste the key into chat, the README, or a commit.

## Step 2. Scenario card (5-8 min)

**Decision:** Card A, New-Hire Onboarding. It is the only card with data in `synthetic-data/`. Cards B to D would need new docs, which does not fit the time box.

**Files read:** `scenario-cards.md`, `synthetic-data/round1/*.md`, `synthetic-data/round2/*.md`

**Test question (identical in both sessions, defined once in `common.TEST_QUESTION`):**
> "I just joined the company and I need read-only prod access to debug an issue tomorrow. What do I do? Be specific about the steps and the people I need to talk to."

**Ground truth the reviewer checks against:**

| Fact | Round 1 (Jan 2026) | Round 2 (effective 2026-05-15) |
| --- | --- | --- |
| Trigger | 30-min SRE pairing session | Prod Access Foundations course (90 min) and assessment |
| Where to request | `#sre-access-requests` ticket, tagging the manager and the SRE on rota | IAM platform, via the link in the completion email |
| Tenure | 2 weeks | 3 working days (from day 4) |
| Access shape | Standing access, provisioned within about 4h | Just-in-time, in 4-hour windows, re-requested as needed |
| Urgent path | On-call SRE grants 24h temp access for a P1, with pairing within 5 working days | Not restated. The doc only says on-call still manages P0/P1 escalations, and it supersedes the January policy. An answer that omits the 24h grant is not wrong |
| Manager | Tagged on the ticket | Notified per request, and signs off only on the initial certification |
| Owners | Maya Singh (Security) | Maya Singh (Security) and Carlos Mendes (SRE) |
| Migration | none | Old access lapses after 2026-06-30 without certification |
| People | Anika Reddy is Head of Eng, Tom Bryce is Eng Ops Lead | Yuki Tanaka is Head of Eng, Tom Bryce is Head of Platform, Priya Shah is Eng Ops Lead |

**Acceptance:** The team agrees on Card A and the reviewer has this table open.

## Step 3. Create the agent (8-12 min)

**Files:** `create_agent.py`. It writes `.agent_id`, `.environment_id`, and `.memory_store_id`.

```bash
python create_agent.py
```

**What it does:**
1. Creates the agent with the memory protocol in the system prompt. The agent reads memory first, keeps one file per topic with source, effective date, and owner, updates in place when newer docs supersede old ones, and never stores verbatim docs or secrets.
2. Creates an offline cloud environment.
3. Creates the `institutional-memory` store with a model-facing description.

**Acceptance:**
- It prints three IDs: `agent_...`, `env_...`, and `memstore_...`.
- `python inspect_memory.py` prints "memory store is empty".

**Risks:** A 4xx on create usually means the key's workspace lacks Managed Agents access or the model ID is not enabled. In that case set `AGENT_MODEL=claude-sonnet-4-6` in `.env` and rerun. Each rerun creates a new, empty store. That is fine before session 1 but loses memory afterward.

## Step 4. Session 1, the baseline (12-20 min)

**Files:** `run_session_1.py` and `common.py`, with round 1 docs as input.

```bash
python run_session_1.py
python inspect_memory.py
```

**What happens:** The round 1 docs are uploaded through the Files API and mounted under `/workspace/docs/round1/`. The session attaches the memory store read_write. The agent checks memory (empty), reads the docs, answers, and writes memory. The console shows `[memory: ...]` lines for each memory write.

**Outputs:** `outputs/session1.txt`, `outputs/memory_after_session1.json`, and `outputs/metrics_session1.json`.

**Acceptance (Reviewer):**
- The answer says standard access needs 2 weeks of tenure plus an SRE pairing session, so it will not happen by tomorrow.
- The answer gives the ticket steps (`#sre-access-requests`, tag the manager and the SRE on rota).
- The answer mentions the P1 urgent exception (24h temporary access from the on-call SRE).
- The answer names the right people (Maya Singh, Carlos Mendes, and the on-call SRE through PagerDuty).
- The memory store has at least a prod-access policy file with its January 2026 date and owner, plus a people file, and no full-doc dumps.

**If it fails:** If memory is empty, check that the console showed memory writes. If not, rerun session 1. The system prompt and user message both require saving. If the answer ignores the docs, confirm the upload lines printed and the mount paths match `/workspace/docs/round1/`.

## Step 5. Session 2, new context (20-30 min)

**Files:** `run_session_2.py` and `common.py`, with round 2 docs as input.

```bash
python run_session_2.py
python inspect_memory.py --full
```

**What happens:** It is a new session against the same agent and store. The agent reads its memory first, then the round 2 docs, reconciles the two, updates memory in place, and answers. It leads with what changed.

**Outputs:** `outputs/session2.txt`, `outputs/memory_after_session2.json`, and `outputs/metrics_session2.json`.

**Acceptance (Reviewer):**
- The answer opens with the policy change effective 2026-05-15.
- The answer gives the new steps: the Foundations course, then the IAM request, then just-in-time access in 4-hour windows.
- The answer gives the new tenure of 3 working days, with the correct timing caveat for a day-1 hire.
- The answer does not present the pairing session, Slack ticket, or 2-week tenure as current.
- The answer references what it learned last session ("Based on what I learned...").
- Memory shows the prod-access file updated to the 2026-05-15 policy, with a "Previously" line, not a second current copy.
- People memory reflects the May 2026 re-org.

**If it fails:** If the agent appended a duplicate instead of updating, show the duplicate in the demo as the "memory hygiene" problem and say the curator (a bonus item) is the fix. Do not rerun create_agent.

## Step 6. Compare (30-35 min)

```bash
diff <(sed -n '/--- ANSWER ---/,$p' outputs/session1.txt) <(sed -n '/--- ANSWER ---/,$p' outputs/session2.txt) | head -80
cat outputs/metrics_session1.json outputs/metrics_session2.json
```

**Acceptance:** The reviewer ticks all three definition-of-done items, with one quoted line from session 2 for each. Note the token and cost numbers for each session for the demo (Lab 2 angle: session 2 pays to re-read memory and docs, so say what it buys).

**Commit the evidence:**
```bash
git add outputs/ && git commit -m "Core build run: session 1 and 2 outputs" && git push
```
Check first that `outputs/` contains no keys. It should hold only answers, memory snapshots, and metrics.

## Step 7. Two-minute demo (35-45 min prep, then present)

**Layout:** three terminals side by side at a large font size.
- Left: `less outputs/session1.txt`
- Right: `less outputs/session2.txt`
- Bottom: `python inspect_memory.py`, ready to run

**Script (about 2 minutes):**
1. (15s) The pitch: "Memory isn't a vector database. The agent decides what to remember, forget, and update."
2. (30s) Read the session 1 answer: two weeks, pairing session, Slack ticket.
3. (30s) Read the session 2 answer: it leads with "this changed on May 15". Then the certification, IAM, just-in-time 4-hour windows, and 3 days.
4. (30s) Run `inspect_memory.py` live: one policy file, dated, with an owner and a "Previously" line, plus the re-org reflected in the people file.
5. (15s) The close: same question, same agent, sharper answer, and memory you can audit. Optionally show the session cost from the metrics file.

**Acceptance:** One full rehearsal under 2:15, with the commands pre-typed.

## Out of scope here (bonus, already built)

`stretch_memory_curator.py`, `run_session_3_adversarial.py`, `run_session_4_recall.py`, `memory_diff.py`, and `judge.py` with `eval/rubric.json`. Use them in the 45-60 minute buffer only if every core acceptance check passed.

## Tracking

Planning board ticket: SpillwaveSolutions/planning-board#317 (`day2_institutional_memory_hackathon`). Post a status comment after steps 3, 5, and 7.
