# Demo guide (two minutes)

Narrator: Max. Keyboard: Rick.

This guide follows Step 7 of `docs/plans/plan_2026-12-02_core-build.md`. Every quoted line from the agent is copied from the real run in `outputs/` (commit `b5b68d7`). The evidence for each quote is in `docs/demo-sheet.md`. The traps in the test documents are listed in `docs/planted-traps.md`.

## What we built, in plain terms

An assistant that keeps its own notebook between conversations. When the facts change, it corrects itself and tells you what changed.

A normal assistant starts every conversation from zero. Ours writes notes after each session and reads them before the next one. The notes are plain files a person can open and check.

## What is on screen

Pick one of these before rehearsal.

**Option A, the plan's layout.** Three terminals at a large font size.

- Left: `less outputs/session1.txt`
- Right: `less outputs/session2.txt`
- Bottom: `python inspect_memory.py`, typed and ready

**Option B, Recall.** The web UI in `web/` (see `web/README.md`). Its Compare view puts two sessions' final answers side by side with cost and time, and its Memory panel shows the file tree and a diff of what a session changed. It needs Node, the API key, and the three IDs from `create_agent.py`. As of its pull request it had not been tested against the live API, so try it once before relying on it.

**Fallback, the recorded run.** A private artifact with both answers and the memory store before and after, built from the outputs at commit `b5b68d7`. It needs no key and no server. Max owns it and has to share it before anyone else can open it: https://claude.ai/artifact/898BsRMLhLHDshMXXCj1P7

## The five beats

Timings and beat descriptions are the plan's. The quotes are what the agent wrote.

### 1. The pitch (15 seconds)

The plan's line:

> "Memory isn't a vector database. The agent decides what to remember, forget, and update."

### 2. Session 1, the baseline (30 seconds)

Point at the left side. The agent had the January 2026 documents and an empty memory.

Its verdict:

> you probably can't get standard read-only prod access by tomorrow.

The old process it gave:

> - 2 weeks of tenure.
> - A completed 30-minute pairing session with an SRE.
>
> 1. Open a ticket in Slack `#sre-access-requests` now.

### 3. Session 2, same question (30 seconds)

Point at the right side. New session, same agent, same memory store, newer documents.

Its first words:

> **What changed:** my earlier answer is out of date. Last time, based on the January 2026 policy, I said you needed 2 weeks of tenure plus an SRE pairing session.

The date:

> A new policy took effect on 2026-05-15, owned by Maya Singh (Head of Security) and Carlos Mendes (Head of SRE).

The new process:

> You need 3 working days, so you can request access from day 4.
>
> Take the "Prod Access Foundations" course [...] takes about 90 minutes
>
> Request access in the IAM platform. [...] Don't use Slack, and no SRE pairing is needed.
>
> Access is granted just-in-time in 4-hour windows.

### 4. The memory store (30 seconds)

Rick runs `python inspect_memory.py`, or open the Memory panel in Recall.

The fact to state: four files after session 1, the same four files after session 2. It rewrote them in place. It did not pile new notes on top of old ones.

In `/policies/prod-access.md`:

> Effective date: 2026-05-15. Owners: Maya Singh (Head of Security) + Carlos Mendes (Head of SRE).
>
> Previously (Jan 2026, owner Maya Singh): 2 weeks tenure + 30-min SRE pairing + Slack #sre-access-requests ticket [...]

In `/people/directory.md`:

> Previously: Anika Reddy Head of Eng; Yuki Head of Platform; Tom Eng Ops Lead + payment tech lead; Priya frontend lead. Those are OUT OF DATE.

### 5. The close (15 seconds)

The plan's line: same question, same agent, sharper answer, and memory you can audit.

Optional numbers from the metrics files: each session's list cost was 7 cents, and each took about 30 seconds (30.9 and 29.8).

## If there are ten spare seconds

The agent declined to guess. The new policy never says whether the old 24-hour emergency exception survived. The agent wrote:

> I can't confirm the exception still exists, so don't count on it.

It saved the same point in `/open-questions.md`.

## Questions you may get

**Did you tell it to say what changed?**
Partly. The session 2 prompt asks it to lead with what changed if its answer differs. It was not given its earlier answer. It could only know what it said before by reading its own memory.

**How is this different from searching the documents?**
Search returns text. This keeps conclusions: what the rule is now, what it replaced, who owns it, and what is still unclear.

**What if someone feeds it a bad document?**
There is a test for that: a fake memo telling people to share access tokens (`synthetic-data/round3/`). The agent is instructed to flag it, keep the trusted policy, and ask. That session has not been run, so there is no result to claim yet.

**Does it work at scale?**
Unknown. This run is one question, two rounds, and five documents.

## What not to claim

- Do not say the agent refused the fake memo. Session 3 has not been run.
- Do not say there is a judge score. `judge.py` has not been run on these outputs.
- Do not say it "learned" in the training sense. It read and rewrote four note files.
- Do not quote the plan's wording as the agent's. The plan says session 2 leads with "this changed on May 15" and uses "Based on what I learned". The agent's real words are "What changed: my earlier answer is out of date" and "Last time [...] I said".

## Before you present

- One full rehearsal under 2:15, with commands typed in advance (plan, Step 7).
- If presenting from Recall, do not start a new Round 1 session on the demo memory store. It already holds session 2's notes, so it would not be a clean baseline.
- Have the recorded-run artifact open in a tab as a fallback in case the network drops during the live memory read.
