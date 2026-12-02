---
type: DecisionRecord
title: Production Access Policy (May 2026)
description: "Read-only prod: 3 working days tenure + Prod Access Foundations cert + JIT 4h access via IAM platform; no SRE pairing, no Slack ticket."
status: current
truth_state: current
verified: true
source: /workspace/docs/round2/policy-update-2026-05-15.md
last_verified: 2026-12-02
tags: [institutional-memory, decisionrecord]
effective_date: 2026-05-15
owner: Maya Singh (Head of Security) and Carlos Mendes (Head of SRE)
links:
  - target: /decisions/prod-access-policy-2026-01.md
    rel: supersedes
author: institutional-memory-agent/session2
timestamp: "2026-12-02T23:50:19Z"
---

# Production Access Policy (May 2026)

Supersedes Jan 2026 policy (reason: April incident review PROD-INC-04-2026; pairing backlog hit 3 weeks; 40 -> 280 engineers; SOC2 auditability).
Read-only process:
1. Tenure: 3 working days (was 2 weeks) - can request from day 4.
2. Complete "Prod Access Foundations" course in BTS Learning portal (90 min, self-paced) and pass the assessment.
3. Request access in the IAM platform (link in the course-completion email).
4. Access is just-in-time, 4-hour window per request; re-request as needed. Manager is notified of each request; manager sign-off only for the initial certification.
No SRE pairing, no Slack (#sre-access-requests) ticket.
Migration: existing read-only holders keep access until 2026-06-30, then must certify.
Unchanged: read-write and privileged requirements; on-call rotation handles P0/P1.
Gap: the doc does not mention the old 'urgent 24h on-call SRE exception' - unclear whether it still exists; confirm with Carlos Mendes/Maya Singh.
