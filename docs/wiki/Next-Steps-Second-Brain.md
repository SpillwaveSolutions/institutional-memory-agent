# Next Steps: Second Brain

![Memory store vs second brain](https://raw.githubusercontent.com/SpillwaveSolutions/institutional-memory-agent/second-brain-memory/docs/next-steps/images/infographic_second_brain.png)

We tried Rick's **second brain** as the agent's memory: a [project-knowledge-capture](https://github.com/SpillwaveSolutions/project-knowledge-capture) bundle in the **OKF** format (typed concepts, typed edges, truth state, progressive disclosure, Git-native). It replaces the Managed Agents memory store, and the agent reaches it through six custom tools.

**Result:** answer and memory scores are **the same** (14/15 and 7/7 on sessions 1 and 2). The second brain gives memory that is **easier to audit and harder to corrupt**:
- supersession is a typed edge that PKC enforces
- secrets are scrubbed in code
- every session is a git commit
- each tenant has its own brain

It is **3x slower** on session 2 (96.8 s against 29.8 s, at the same $0.07). A one-call context pack is the first fix.

![Architecture](https://raw.githubusercontent.com/SpillwaveSolutions/institutional-memory-agent/second-brain-memory/docs/next-steps/diagrams/01_brain_architecture_imagen.png)

![Graph after session 2](https://raw.githubusercontent.com/SpillwaveSolutions/institutional-memory-agent/second-brain-memory/docs/next-steps/diagrams/02_okf_graph_after_session2_imagen.png)

## Stretch goals

| Goal | Status |
| --- | --- |
| S1 Explicit memory policy | Done (also enforced in code) |
| S2 Memory curator | Partial (validate + doctor every session; LLM curator next) |
| S3 Adversarial round | Partial (`brain_flag` built and tested offline; live run next) |
| S4 "What have you learned?" | Next |
| S5 Per-tenant memory | Partial (brain per tenant; leak test next) |
| S6 Memory + Routines | Next |
| S7 Long context + compaction | Next |
| S8 Memory diff | Done (git per session, UI diffs) |
| S9 Sub-agents per topic | Partial (catalogs as topic boundaries) |

## Next steps

1. Add a `brain_context` pack tool to cut round trips.
2. Run session 3 (adversarial) and session 4 (recall) on the brain.
3. Run two tenants side by side with a leak check.
4. Add an LLM curator that acts on `doctor` output.
5. Add a routine that ingests new docs.
6. Add one sub-agent per catalog.

**Full write-up:** [NEXT_STEPS_SECOND_BRAIN.md](https://github.com/SpillwaveSolutions/institutional-memory-agent/blob/second-brain-memory/docs/NEXT_STEPS_SECOND_BRAIN.md) · **PR:** [#4](https://github.com/SpillwaveSolutions/institutional-memory-agent/pull/4)
