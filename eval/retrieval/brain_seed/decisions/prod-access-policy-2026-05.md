---
type: DecisionRecord
title: Production Access Policy (certification + JIT, May 2026)
description: Read-only prod access via online certification + 4h just-in-time IAM access; 3 working days tenure; no SRE pairing, no Slack ticket.
status: current
truth_state: current
verified: true
source: /workspace/docs/round2/policy-update-2026-05-15.md
last_verified: 2026-12-02
tags: [institutional-memory, decisionrecord]
effective_date: 2026-05-15
owner: Maya Singh (Head of Security) and Carlos Mendes (Head of SRE)
links:
  - target: /decisions/prod-access-policy.md
    rel: supersedes
author: institutional-memory-agent/session2
timestamp: "2026-12-02T23:41:30Z"
---

# Production Access Policy (certification + JIT, May 2026)

Supersedes Jan 2026 policy. Reason: April incident review (PROD-INC-04-2026); pairing backlog hit 3 weeks; 40 -> 280 engineers; SOC2 auditability.
Read-only process: (1) complete "Prod Access Foundations" course in BTS Learning portal (90 min, self-paced); (2) after passing assessment, request access in the IAM platform (link in completion email); (3) access is just-in-time, 4-hour window per request, re-request as needed; (4) manager is notified of each request; manager sign-off only for initial certification.
No SRE pairing, no Slack ticket (#sre-access-requests no longer used).
Tenure: reduced from 2 weeks to 3 working days (request from day 4).
Migration: existing read-only holders keep access through 2026-06-30, then must be certified.
Unchanged: read-write and privileged requirements; on-call rotation handles P0/P1 escalations.
NOT stated in new doc: whether the old urgent 24h on-call-SRE exception still exists (unverified; ask Security/SRE). Whether "initial certification" needs manager sign-off mechanics is also not detailed.
