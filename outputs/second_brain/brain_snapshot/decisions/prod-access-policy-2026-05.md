---
type: DecisionRecord
title: Production Access Policy (May 2026)
description: Read-only prod access via online certification + 4h just-in-time IAM access; 3 working days tenure; no SRE pairing, no Slack ticket.
status: current
truth_state: current
verified: true
source: /mnt/session/uploads/workspace/docs/round2/policy-update-2026-05-15.md
last_verified: 2026-12-02
tags: [institutional-memory, decisionrecord]
effective_date: 2026-05-15
owner: Maya Singh (Head of Security) and Carlos Mendes (Head of SRE)
links:
  - target: /decisions/prod-access-policy-2026-01.md
    rel: supersedes
author: institutional-memory-agent/session2
timestamp: "2026-12-02T23:11:17Z"
---

# Production Access Policy (May 2026)

Supersedes Jan 2026 policy. Reason: April incident review (PROD-INC-04-2026); pairing backlog hit 3 weeks; company grew 40 -> 280 engineers; SOC2 auditability.

Read-only process:
1. Complete "Prod Access Foundations" course in BTS Learning portal (90 min, self-paced) and pass assessment.
2. Request access in the IAM platform (link in the course completion email).
3. Access is just-in-time, 4-hour window per request; re-request as needed.
4. Manager notified of each request; manager sign-off only needed for the initial certification.
No SRE pairing, no Slack ticket.

Tenure: reduced from 2 weeks to 3 working days (request from day 4).
Migration: existing read-only holders keep access until 2026-06-30, then must certify.
Unchanged: read-write and privileged requirements; on-call rotation handles P0/P1 escalations.
Not addressed in the new doc: the old 24h urgent no-pairing exception (pairing no longer exists) - unclear whether it survives; confirm with on-call SRE / Carlos Mendes.
