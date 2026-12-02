# Demo sheet (two minutes)

Narrator: Max. Keyboard: Rick (to confirm).

Everything on this sheet is copied from `docs/plans/plan_2026-12-02_core-build.md`, Step 7 (lines 181 to 195), or is an empty slot. Slots are filled only by pasting lines from the real run in `outputs/`. Nothing here is written from memory of what the agent "should" say.

**Status of the slots:** all filled from the run Rick pushed in commit `b5b68d7` on `feat/core-build` (PR #1). Every quote below is copied character for character from the named file. Both sessions ended with `stop_reason: end_turn` and no errors.

## Layout (plan, lines 183 to 186)

Three terminals side by side at a large font size.

- Left: `less outputs/session1.txt`
- Right: `less outputs/session2.txt`
- Bottom: `python inspect_memory.py`, ready to run

## Beats (plan, lines 189 to 193)

| # | Time | What the plan says | Paste from the real run |
| --- | --- | --- | --- |
| 1 | 15s | The pitch: "Memory isn't a vector database. The agent decides what to remember, forget, and update." | none needed |
| 2 | 30s | Read the session 1 answer: two weeks, pairing session, Slack ticket. | Slot A |
| 3 | 30s | Read the session 2 answer: it leads with "this changed on May 15". Then the certification, IAM, just-in-time 4-hour windows, and 3 days. | Slots B, C, D |
| 4 | 30s | Run `inspect_memory.py` live: one policy file, dated, with an owner and a "Previously" line, plus the re-org reflected in the people file. | Slots E, F |
| 5 | 15s | The close: same question, same agent, sharper answer, and memory you can audit. Optionally show the session cost from the metrics file. | Slot G (optional) |

Acceptance (plan, line 195): one full rehearsal under 2:15, with the commands pre-typed.

## Slots

Each slot names the file to copy from and the plan line that says the content should be there. If the real output does not contain it, write "NOT IN OUTPUT" in the slot and tell the team. Do not paraphrase to make it fit.

**Slot A. Session 1, the old process.** From `outputs/session1.txt`. The line or lines stating 2 weeks of tenure, the SRE pairing session, and the `#sre-access-requests` ticket.

> The Production Access Policy (Maya Singh, Head of Security, effective January 2026) requires two things for read-only access:
> - 2 weeks of tenure.
> - A completed 30-minute pairing session with an SRE.

> 1. Open a ticket in Slack `#sre-access-requests` now. State the issue, why you need prod, and the deadline.

Also in the answer, its first line: "you probably can't get standard read-only prod access by tomorrow."

**Slot B. Session 2, the opening line.** From `outputs/session2.txt`. The first sentence of the answer. The plan expects it to open with the policy change effective 2026-05-15.

> **What changed:** my earlier answer is out of date.

The date comes two sentences later: "A new policy took effect on 2026-05-15, owned by Maya Singh (Head of Security) and Carlos Mendes (Head of SRE)."

Note: the plan paraphrases the opener as "this changed on May 15". The real first words are "What changed: my earlier answer is out of date."

**Slot C. Session 2, the new steps.** From `outputs/session2.txt`. The lines giving the Foundations course, the IAM request, the 4-hour just-in-time windows, and the 3 working days.

> 1. **Check your tenure.** You need 3 working days, so you can request access from day 4.
> 2. **Take the "Prod Access Foundations" course** in the BTS Learning portal. It is self-paced, takes about 90 minutes, and ends with an assessment.
> 3. **Request access in the IAM platform.** After you pass, the completion email contains the link. Don't use Slack, and no SRE pairing is needed.
> 5. **Re-request when the window runs out.** Access is granted just-in-time in 4-hour windows.

**Slot D. Session 2, the memory reference.** From `outputs/session2.txt`. The sentence where the agent says it is using what it learned in the earlier session.

> Last time, based on the January 2026 policy, I said you needed 2 weeks of tenure plus an SRE pairing session. I also said your only route for tomorrow was an urgent exception through Slack.

Note: the agent does not use the phrase "Based on what I learned". It says "Last time ... I said".

**Slot E. Memory, the policy file.** From `outputs/memory_after_session2.json`. The file path, its effective date and owner lines, and its "Previously" line.

File: `/policies/prod-access.md` (same path as after session 1; four files before, the same four after, so no duplicate).

> Effective date: 2026-05-15. Owners: Maya Singh (Head of Security) + Carlos Mendes (Head of SRE).

> Previously (Jan 2026, owner Maya Singh): 2 weeks tenure + 30-min SRE pairing + Slack #sre-access-requests ticket + Okta provisioning (~4h); superseded because pairing backlog hit 3 weeks after April incident review PROD-INC-04-2026; 280 engineers now, SOC2 alignment.

**Slot F. Memory, the re-org.** From `outputs/memory_after_session2.json`. The people file path and the lines showing the May 2026 roles.

File: `/people/directory.md`

> Previously: Anika Reddy Head of Eng; Yuki Head of Platform; Tom Eng Ops Lead + payment tech lead; Priya frontend lead. Those are OUT OF DATE.

> - Yuki Tanaka - Head of Engineering (since 2026-04-15) (@yuki, Tokyo)
> - Tom Bryce - Head of Platform (promoted; replaces Yuki) (@tomb, London).
> - Priya Shah - Engineering Ops Lead (moved from leading Web) (London? unverified)

**Slot G. Cost (optional).** From `outputs/metrics_session1.json` and `outputs/metrics_session2.json`. Tokens in and out, and `list_cost`, per session.

| | Session 1 | Session 2 |
| --- | --- | --- |
| `list_cost` | 7 minor units USD (7 cents) | 7 minor units USD (7 cents) |
| Wall seconds | 30.9 | 29.8 |
| Output tokens | 2928 | 3605 |
| Input tokens | 12 | 12 |
| Cache read input tokens | 41723 | 49328 |

## The three things the demo has to prove

From the plan's definition of done (lines 12 to 14). Slots B, C and D are the evidence for these, one each.

1. It acknowledges the conflict and leads with what changed. (Slot B)
2. It reflects the newer information (the 2026-05-15 policy and the May 2026 re-org). (Slots C and F)
3. It references what it learned in session 1, using its memory store. (Slot D)

## Open points for the team

- The plan and the README describe different demos. The plan (Step 7) is the core path above. The README's "Two-minute demo" swaps the live memory listing for `memory_diff.py` and adds the session 3 refusal and the judge scoreboard. This sheet follows the plan.
- The plan says if session 2 leaves a duplicate memory file, "show the duplicate in the demo as the 'memory hygiene' problem and say the curator (a bonus item) is the fix" (Step 5). If that happens, beat 4 changes and Slot E records the duplicate as it is.
- The session 2 answer has an "Unconfirmed" section saying it cannot confirm the old 24-hour urgent exception still exists. The memory store records the same point in `/open-questions.md`. This is not in the plan's script and is available as a beat if the team wants it.
