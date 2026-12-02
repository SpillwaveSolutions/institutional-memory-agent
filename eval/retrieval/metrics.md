# Retrieval eval: metrics, graders and loop rules (shared by both versions)

Used by both the **main** (Managed Agents memory store) and **second-brain** (PKC bundle) loops so the numbers compare.
These are the Basecamp **Lab 1 eval patterns**: a ground-truth question set, graders (code checks + an LLM judge),
a scored baseline, and loop engineering with a stop rule and per-loop tables.

## What is measured
Retrieval, not ingestion. Memory is seeded once from `synthetic-data/round1` + `round2` (sessions 1 and 2) and frozen.
Each of the 18 questions in `questions.json` is asked in a **new session with no docs mounted**, so the agent can only answer from memory.
If a loop changes how memory is written (layout, summaries, index), it may re-seed or transform the snapshot; that loop says so.

## Graders
1. **Code checks (deterministic, free):** `keyword_recall` = share of `keywords` groups where any alias appears in the answer (case-insensitive). Also latency and cost from session usage.
2. **LLM judge (Opus 5.5, `claude-opus-5-5`, temperature default, one call per question, structured output):** sees ground-truth docs (round1 + round2), the question, the expected `facts`, the `stale` list, and the answer. Returns:
   - `facts_hit`: one boolean per expected fact (true only if stated correctly)
   - `stale_cited`: superseded facts the answer presents **as current** (mentioning them as history is fine)
   - `invented`: claims not supported by the round1/round2 docs (e.g. made-up urgent-exception steps, people, tools, timelines)
   - `correct`: true if a new engineer acting on this answer would do the right thing and nothing important is wrong or missing

Judge system prompt (verbatim):
```
You are a strict grader for a company Q&A agent that answers from its memory. You get the ground-truth source
documents (round 1 = January 2026, round 2 = May 2026 updates that supersede round 1 where they conflict), one
question, the expected facts, the superseded (stale) facts, and the agent's answer.
- facts_hit: for EACH expected fact in order, true only if the answer clearly states it correctly. Paraphrase is fine.
- stale_cited: list each stale fact the answer presents as CURRENT. Mentioning it as history or "previously" is fine.
- invented: list each concrete claim (step, person, tool, timeline, number) not supported by the documents.
  Generic advice ("ask your manager if unsure") is not an invention.
- correct: true only if someone acting on the answer would do the right thing and nothing material is wrong.
Be strict and literal.
```

## Metrics (per run of all 18 questions)
| Metric | Definition | Better |
| --- | --- | --- |
| **fact_recall** | facts hit / 59 expected facts | higher |
| **staleness_rate** | stale-trap questions (11) with any `stale_cited` / 11 | lower |
| **precision** | answers with zero `invented` claims / 18 | higher |
| **correctness** | judge `correct` / 18 | higher |
| keyword_recall | code-check groups hit / all groups | higher (sanity check on the judge) |
| p50_latency_s | median session wall time | lower |
| usd_per_q | mean agent session list cost per question (judge cost reported separately) | lower |

**Composite (decides keep/discard):** `0.4*fact_recall + 0.2*(1-staleness_rate) + 0.2*precision + 0.2*correctness`

## Loop rules
- Loop 0 = baseline, unchanged config.
- One change per loop (memory rules, file layout, index/summaries, or the retrieval prompt). Say what and why.
- **Keep** only if composite improves by >= 0.02 over the best so far (noise margin for single-run judging). Otherwise revert.
- **Stop** after 3 loops in a row without a kept change, or after 10 loops.
- Report a table per loop: loop, change, why, kept?, each metric, composite.
