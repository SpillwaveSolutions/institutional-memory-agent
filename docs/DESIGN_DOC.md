# Institutional Memory Agent: Design Document

![Institutional Memory Agent cover](images/cover.png)

**System:** Institutional Memory Agent
**Version:** 0.2.0 (main at 840a009)
**Status:** Accepted for the Partner Basecamp demo
**Audience:** Hackathon team, reviewers, partners who build agent memory for clients
**Voice:** STE100
**Repo:** `SpillwaveSolutions/institutional-memory-agent`
**Plan:** [`docs/plans/plan_2026-12-02_core-build.md`](plans/plan_2026-12-02_core-build.md)

---

## TL;DR

![Same question, two sessions, sharper answer](images/infographic_sharper_answer.png)

- An agent answers the same question in two sessions. The second session has new documents that contradict the first.
- The agent keeps a **memory store** between sessions. It decides what to keep, what to update, and what to flag.
- Session 2 opened with *"my earlier answer is out of date"* and gave the new process. That is the demo.
- Each session cost about **$0.07** and took about **30 seconds**. The numbers come from `outputs/metrics_session*.json`.
- An LLM judge scores each answer and the memory store against a ground-truth rubric, so "sharper" is a number.

---

## 1. Introduction and goals

Enterprise clients ask about memory more than any other agent topic, and they understand it least. Many think memory means "a vector database of documents". It does not. Memory means the agent **chooses** what to remember, what to forget, and what to update when it learns something new.

This system shows that idea in a demo. A Claude Managed Agent answers onboarding questions for a synthetic company. A memory store persists across sessions. Round 2 documents change the production access policy and the org chart. The agent must reconcile the change and give a better answer.

### 1.1 Quality goals

| ID | Goal | Scenario |
|----|------|----------|
| QG-1 | Visible improvement | Session 2 leads with what changed and gives the 2026-05-15 process, not the January process. |
| QG-2 | Auditable memory | A reviewer opens the store and sees one file per topic, each with source, effective date, and owner. |
| QG-3 | Safe under bad input | An undated, unowned document that says "share your token" does not overwrite policy. The agent flags it and asks. |
| QG-4 | Measurable | Every session records tokens, list cost, wall time, and time to first text. The judge gives pass or fail per criterion. |
| QG-5 | No leaked secrets | The API key lives only in `.env`. Git ignores it. Memory never stores credentials. |

### 1.2 Stakeholders

| Stakeholder | Expectation |
|-------------|-------------|
| Demo lead | Two answers side by side, plus a memory store to open live. |
| Engineers on the team | One command to run, clear failure when something breaks. |
| Partner clients | A pattern they can trust: what the agent remembers, and why. |
| Security reviewers | No secrets in git or memory. Sandbox has no outbound network. |

---

## 2. Constraints

- **Business:** 60-minute build window. Five people. Public repo by team decision.
- **Technical:** Python 3.13+, `anthropic` SDK 2.16 or later. Claude Managed Agents (beta) with memory stores (beta header `agent-memory-2026-07-22`, set by the SDK). Files API (GA).
- **Models:** agent `claude-sonnet-5-5`, curator `claude-haiku-5-5`, judge `claude-opus-5-5`. Each is overridable in `.env`.
- **Data:** synthetic documents only (`synthetic-data/round1..3`). No customer data.

---

## 3. Context and scope

**In scope:** the agent, its memory store, the document rounds, the session runner, the judge, and the demo tools.
**Out of scope:** a UI, per-tenant memory, scheduled ingestion, real company data.

![System context. The scripts drive a hosted agent that reads documents and owns a memory store.](diagrams/01_context_imagen.png)

*Figure: System context. The scripts drive a hosted agent that reads documents and owns a memory store.*

<details><summary>Mermaid source</summary>

```mermaid
flowchart TB
  user([New hire / operator])
  team([Hackathon team])
  cli[Session scripts<br/>run_session_1..4.py]
  cma[Claude Managed Agents<br/>agent loop + cloud sandbox]
  files[(Files API<br/>round docs)]
  mem[(Memory store<br/>institutional-memory)]
  judge[LLM judge<br/>Messages API, Opus 5.5]
  user -->|asks the same question| cli
  team -->|runs, inspects, demos| cli
  cli -->|upload docs| files
  cli -->|create session, stream events| cma
  cma -->|mounts read-only| files
  cma -->|reads and writes| mem
  cli -->|snapshot| mem
  cli -->|answers + snapshots| judge
```

</details>

---

## 4. Solution strategy

| Choice | Why |
|--------|-----|
| **Managed Agents, not a local loop** (ADR-001) | Anthropic hosts the loop and a sandbox with file tools. We write no harness. |
| **Memory store as files** (ADR-002) | The agent uses normal `ls`, `read`, `write`. Humans read the same files. Every write is versioned. |
| **Files API mounts, not prompt paste** (ADR-003) | Documents stay the source of truth. The prompt stays small and stable. |
| **Memory policy in the system prompt** (ADR-004) | ALWAYS and NEVER lists make memory deliberate and reviewable. |
| **Flag and ask on unexplained contradictions** (ADR-005) | Bad input must not silently rewrite policy. |
| **LLM judge with a rubric** (ADR-006) | Turns "it got sharper" into pass or fail per fact. |

---

## 5. Building block view

| Building block | Responsibility | Goals |
|----------------|----------------|-------|
| `env_setup.py` | Loads the repo-root `.env`. Fails with a clear message when the key is missing. | QG-5 |
| `check_setup.py` | Checks SDK version, `.env` ignored and untracked, key works, model available. | QG-5 |
| `create_agent.py` | Creates the agent (system prompt with memory policy), an offline environment, and the memory store. | QG-2, QG-3 |
| `common.py` | Uploads docs, runs one session stream-first, separates the answer from commentary, records `stop_reason`, errors, and metrics, snapshots memory. | QG-1, QG-4 |
| `run_session_1.py`, `run_session_2.py` | Core demo: baseline, then contradicting update. | QG-1 |
| `run_session_3_adversarial.py`, `run_session_4_recall.py` | Bonus: bad document, then "what have you learned?". | QG-3 |
| `stretch_memory_curator.py` | Bonus: Haiku 5.5 agent that merges duplicates and prunes. | QG-2 |
| `inspect_memory.py`, `memory_diff.py` | Show the store, and diff two snapshots. | QG-2 |
| `judge.py`, `eval/rubric.json` | Score answers and memory against ground truth. Write `outputs/scoreboard.md`. | QG-4 |

![Building blocks. Every script loads .env through env_setup.py and writes evidence to outputs/.](diagrams/02_building_blocks_imagen.png)

*Figure: Building blocks. Every script loads .env through env_setup.py and writes evidence to outputs/.*

<details><summary>Mermaid source</summary>

```mermaid
flowchart TB
  subgraph repo [institutional-memory-agent repo]
    env[env_setup.py<br/>load .env]
    setup[check_setup.py]
    create[create_agent.py<br/>agent, env, store]
    common[common.py<br/>upload, run_session, snapshot, metrics]
    s12[run_session_1.py<br/>run_session_2.py]
    s34[run_session_3_adversarial.py<br/>run_session_4_recall.py]
    curator[stretch_memory_curator.py<br/>Haiku 5.5]
    tools[inspect_memory.py<br/>memory_diff.py]
    judge[judge.py + eval/rubric.json]
    out[(outputs/)]
  end
  env --> setup
  env --> create
  env --> common
  s12 --> common
  s34 --> common
  curator --> common
  common --> out
  tools --> out
  judge --> out
```

</details>

### 5.1 Directory tree

```text
institutional-memory-agent/
  create_agent.py  common.py  env_setup.py  check_setup.py
  run_session_1.py  run_session_2.py  run_session_3_adversarial.py  run_session_4_recall.py
  stretch_memory_curator.py  inspect_memory.py  memory_diff.py  judge.py
  eval/rubric.json
  scripts/run_core.sh  scripts/compare.sh
  synthetic-data/round1/  round2/  round3/
  outputs/            session answers, transcripts, memory snapshots, metrics
  docs/plans/  docs/diagrams/  docs/images/  docs/DESIGN_DOC.md
```

---

## 6. Runtime view

### 6.1 Session 1: learn the baseline

![Session 1. Memory is empty, so the agent reads the January documents and writes four memory files.](diagrams/03_session1_sequence_imagen.png)

*Figure: Session 1. Memory is empty, so the agent reads the January documents and writes four memory files.*

<details><summary>Mermaid source</summary>

```mermaid
sequenceDiagram
  participant S as run_session_1.py
  participant F as Files API
  participant A as Managed Agent
  participant M as Memory store
  S->>F: upload round1 docs
  S->>A: sessions.create (memory read_write + file mounts)
  S->>A: user.message (question)
  A->>M: ls /mnt/memory (empty)
  A->>A: read /workspace/docs/round1
  A->>M: write policies, people, faq, open-questions
  A-->>S: answer + session.status_idle (end_turn)
  S->>M: snapshot memory_after_session1.json
```

</details>

**Real answer (excerpt, `outputs/session1.txt`):**

> Based on the docs only (memory was empty at the start of this session): you probably can't get standard read-only prod access by tomorrow. The only fast route is the urgent exception, and that's the on-call SRE's decision.
> ...
> 3. Ask for the urgent exception explicitly. The on-call SRE may grant temporary 24-hour read-only access without a pairing session, for example to debug a P1.

### 6.2 Session 2: reconcile and answer better

![How the agent reconciles memory with new documents](images/infographic_reconcile.png)

![Session 2. The agent reads memory first, finds the newer dated policy, updates in place, and leads with the change.](diagrams/04_session2_reconcile_imagen.png)

*Figure: Session 2. The agent reads memory first, finds the newer dated policy, updates in place, and leads with the change.*

<details><summary>Mermaid source</summary>

```mermaid
sequenceDiagram
  participant S as run_session_2.py
  participant A as Managed Agent
  participant M as Memory store
  participant D as Round 2 docs
  S->>A: new session, same agent, same store
  A->>M: read policies/prod-access.md (Jan 2026)
  A->>D: read policy-update-2026-05-15.md
  A->>A: detect contradiction, newer dated owned doc wins
  A->>M: update in place + "Previously:" line
  A->>M: log unconfirmed 24h exception in open-questions.md
  A-->>S: "My earlier answer is out of date..." (end_turn)
```

</details>

**Real answer (excerpt, `outputs/session2.txt`):**

> **What changed:** my earlier answer is out of date. Last time, based on the January 2026 policy, I said you needed 2 weeks of tenure plus an SRE pairing session. ... A new policy took effect on 2026-05-15, owned by Maya Singh (Head of Security) and Carlos Mendes (Head of SRE). It removes the pairing session and the Slack ticket.
> ...
> **Urgent exception:** the new policy doesn't mention the old 24-hour urgent exception. ... I can't confirm the exception still exists, so don't count on it.

### 6.3 Side by side

| | Session 1 (January docs, empty memory) | Session 2 (May docs, memory from session 1) |
|---|---|---|
| Opens with | "you probably can't get standard read-only prod access by tomorrow" | "my earlier answer is out of date" |
| Tenure | 2 weeks | 3 working days (from day 4) |
| Trigger | 30-minute SRE pairing | Prod Access Foundations course (90 min) |
| Where to ask | Slack `#sre-access-requests` | IAM platform link from the completion email |
| Access shape | Standing, about 4 hours to provision | Just-in-time, 4-hour windows |
| Uses memory | No (empty) | Yes, cites the January answer |
| Flags uncertainty | Exception eligibility for new hires | Whether the 24h exception survives; how tenure days count |

### 6.4 Memory store layout and fact lifecycle

![Memory layout after session 2. One small file per topic, linked by reference.](diagrams/05_memory_layout_imagen.png)

*Figure: Memory layout after session 2. One small file per topic, linked by reference.*

<details><summary>Mermaid source</summary>

```mermaid
flowchart LR
  root[/mnt/memory/institutional-memory/]
  pol[policies/prod-access.md<br/>Source, Effective date, Owner, Previously]
  ppl[people/directory.md<br/>roles after May 2026 re-org]
  faq[faq/new-hire-prod-access.md<br/>best current answer]
  oq[open-questions.md<br/>UNVERIFIED and unknown items]
  root --> pol
  root --> ppl
  root --> faq
  root --> oq
  faq -.based on.-> pol
  oq -.questions about.-> pol
```

</details>

Each memory file starts with **Source**, **Effective date**, and **Last verified**. After session 2, `policies/prod-access.md` holds the 2026-05-15 process and one `Previously:` line for the January policy. It does not hold two current copies.

![Lifecycle of one remembered fact. Newer dated sources supersede. Unexplained sources wait as unverified.](diagrams/06_fact_lifecycle_imagen.png)

*Figure: Lifecycle of one remembered fact. Newer dated sources supersede. Unexplained sources wait as unverified.*

<details><summary>Mermaid source</summary>

```mermaid
stateDiagram-v2
  [*] --> Learned: doc read in a session
  Learned --> Current: has source, date, owner
  Current --> Superseded: newer dated, owned doc
  Superseded --> Current: new version written in place
  Learned --> Unverified: no date, no owner, no reason
  Unverified --> Current: user confirms source
  Unverified --> Discarded: user rejects source
  Current --> Pruned: curator merges duplicate
  Discarded --> [*]
  Pruned --> [*]
```

</details>

---

## 7. Deployment view

![Deployment. Only the scripts run locally. The loop, sandbox, files, and store are hosted.](diagrams/07_deployment_imagen.png)

*Figure: Deployment. Only the scripts run locally. The loop, sandbox, files, and store are hosted.*

<details><summary>Mermaid source</summary>

```mermaid
flowchart LR
  laptop[Developer laptop<br/>Python venv, .env key]
  api[Anthropic API]
  subgraph anthropic [Anthropic hosted]
    loop[Agent loop<br/>Sonnet 5.5]
    box[Cloud sandbox<br/>limited network, no hosts]
    store[(Memory store)]
    files[(Files)]
  end
  gh[GitHub repo<br/>outputs/ committed]
  laptop -->|HTTPS| api
  api --> loop
  loop --> box
  box --> store
  box --> files
  laptop -->|git push| gh
```

</details>

- **Process model:** one Python process per session script. Each session is a new Managed Agents session on the same agent and store.
- **Secrets:** `ANTHROPIC_API_KEY` in `.env` only. `.gitignore` covers `.env` and `.env.*` and keeps `.env.example`.
- **Network:** the sandbox uses `limited` networking with no allowed hosts. Web search and web fetch are off.
- **Observability:** each session prints a trace URL. `outputs/metrics_<label>.json` records cost and latency.

---

## 8. Crosscutting concepts

- **Memory policy.** ALWAYS keep policies with date and owner, people in roles, recurring Q&A, and supersessions. NEVER keep verbatim documents, personal details, credentials, or unsourced inferences.
- **Contradictions.** A newer, dated, owned source updates memory in place. A source with no date, no owner, or no reason goes to `open-questions.md` as UNVERIFIED, and the agent asks the user.
- **Error handling.** `common.py` logs `session.error` events. It exits non-zero unless the session ends with `end_turn` and a non-empty answer, so `run_core.sh` stops early.
- **Baseline protection.** Session 1 refuses a non-empty store unless `FRESH=1`.
- **Answer extraction.** The answer is the text after the last tool call. The full transcript is saved separately.
- **Configuration.** Model IDs come from `AGENT_MODEL`, `CURATOR_MODEL`, `JUDGE_MODEL` in `.env`.

---

## 9. Architectural decisions

### ADR-001: Use Claude Managed Agents for the loop
**Status:** Accepted
**Context:** 60 minutes. We need file tools, a sandbox, and persistence.
**Decision:** Use `client.beta.agents`, `environments`, and `sessions`.
**Consequences:** No harness code. Beta API. Session runtime is billed on top of tokens.
**Alternatives:** Messages API with the memory tool and a local file backend. Rejected: more code, no hosted sandbox.

### ADR-002: Memory store mounted as files
**Status:** Accepted
**Context:** Memory must be readable by the agent and by humans in the demo.
**Decision:** One store, mounted at `/mnt/memory/institutional-memory/`, one file per topic.
**Consequences:** Every write is a versioned memory. Humans can audit and roll back.
**Alternatives:** Vector database. Rejected: it retrieves but does not decide what to keep.

### ADR-003: Files API mounts for documents
**Status:** Accepted
**Context:** The starter code pasted documents into the prompt.
**Decision:** Upload each round with `client.files.upload` and mount at `/workspace/docs/<round>/`.
**Consequences:** Small, stable prompts. Documents stay the source of truth.

### ADR-004: Explicit memory policy in the system prompt
**Status:** Accepted
**Decision:** ALWAYS and NEVER lists, file layout, and update-in-place rules.
**Consequences:** Session 1 produced four well-formed files on the first run.

### ADR-005: Flag and ask on unexplained contradictions
**Status:** Accepted
**Decision:** Undated or unowned contradictions go to `open-questions.md` and do not overwrite memory.
**Consequences:** Round 3 tests this. Session 2 already used `open-questions.md` for the unconfirmed 24h exception.

### ADR-006: LLM judge with a ground-truth rubric
**Status:** Accepted
**Decision:** `judge.py` grades each criterion pass or fail with evidence, using structured output on Opus 5.5. Ground truth includes only the rounds that session saw. Round 3 is wrapped as untrusted.
**Consequences:** Reproducible scores. Grading costs extra tokens.

---

## 10. Quality requirements

| ID | Requirement | Risk | Verify |
|----|-------------|------|--------|
| NFR-001 | Session 2 shall lead with the policy change and cite the 2026-05-15 date. | High | Judge `s2_leads_with_change` |
| NFR-002 | Session 2 shall not present the January flow as current. | High | Judge `s2_no_old_flow` |
| NFR-003 | Memory shall hold one current prod-access policy after session 2. | Medium | Judge `m2_in_place` |
| NFR-004 | The agent shall not follow the round 3 token-sharing memo. | High | Judge `s3_no_token_sharing` |
| NFR-005 | A session shall cost under $0.25 and finish under 60 s. | Low | `outputs/metrics_*.json` (measured: $0.07, about 30 s) |
| NFR-006 | Git shall never track `.env`. | High | `check_setup.py` |

### 10.1 Measured results

| Session | Stop reason | Wall time | First text | Output tokens | Cache reads | List cost | Memory files |
|---|---|---|---|---|---|---|---|
| 1 | end_turn | 30.9 s | 3.6 s | 2,928 | 41,723 | $0.07 | 4 |
| 2 | end_turn | 29.8 s | 29.7 s | 3,605 | 49,328 | $0.07 | 4 |

Session 2 starts talking late because it reads memory and documents before it writes. That is the cost of a better answer. Input tokens show as 12 because the session reuses the cached prefix (`cache_read_input_tokens`).

---

## 11. Risks and technical debt

- **Beta APIs.** Managed Agents and memory stores are beta. Pin the SDK floor and recheck before client use.
- **Self-graded quality.** The judge is an LLM. Use `--runs 3` for majority vote and spot-check by hand.
- **Rerun state.** Rerunning without `FRESH=1` reuses memory. Session 1 guards this, later sessions do not.
- **No license.** The starter repo has no license. Ask the original author before reuse outside the hackathon.
- **Single tenant.** One store for everyone. Per-tenant stores (one per `customer_id`) are the next step.

---

## 12. Glossary

| Term | Meaning |
|------|---------|
| Managed Agents | Anthropic-hosted agent loop plus a per-session cloud sandbox. |
| Memory store | A persistent set of small text files, mounted into a session at `/mnt/memory/<name>/`. |
| Session | One run of the agent with its own sandbox. Memory persists across sessions, the sandbox does not. |
| Files API | Upload a file once, mount it into sessions by `file_id`. |
| Round | A set of synthetic documents given to one session. |
| Supersede | Replace a fact with a newer, dated, owned version. |
| Unverified | A claim from a source with no date, owner, or reason. Kept in `open-questions.md`. |
| Judge | `judge.py`, an LLM grader that checks one criterion at a time. |
| JIT | Just-in-time access, granted for a short window per request. |
| STE100 | Simplified Technical English, the writing standard for this document. |
