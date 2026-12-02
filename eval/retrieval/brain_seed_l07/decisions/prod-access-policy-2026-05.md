---
type: DecisionRecord
title: Production Access Policy (updated 2026-05-15)
description: Read-only prod access via online certification + 4-hour just-in-time IAM access; no SRE pairing, no Slack ticket; tenure 3 working days.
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
timestamp: "2026-12-02T23:54:18Z"
---

# Production Access Policy (updated 2026-05-15)

Supersedes the Jan 2026 policy. Effective 2026-05-15.

## Why it changed (all reasons stated)
- Following the April incident review (PROD-INC-04-2026), prod access is being tightened.
- SRE pairing session was a bottleneck: backlog grew to 3 weeks.
- Old policy was created when there were 40 engineers; company is now 280; pairing model didn't scale.
- New model is auditable, faster, and aligns with SOC2 controls.
- Access requests centralised in the IAM platform, not Slack.

## New read-only process
1. Complete the "Prod Access Foundations" course in the BTS Learning portal (90 min, self-paced).
2. After passing the assessment, request access through the IAM platform (link is in the learning-portal completion email).
3. Access is just-in-time, scoped to a 4-hour window per request; re-request as needed.
4. Manager is notified of each request. No manager sign-off for individual requests - only for the initial certification.
No SRE pairing session required. No Slack ticket required.

## Tenure
Reduced from 2 weeks to 3 working days: can certify and request access from day 4.

## Migration
Existing read-only holders under old policy keep access through 2026-06-30, then must complete the new certification or lose access.

## Unchanged
- Read-write and privileged access requirements unchanged (read-write: 6 wks + read-only + tech lead + SRE sign-off; privileged: on-call cert ~12 wks).
- On-call rotation continues to manage P0/P1 escalations.

## Not addressed by the document
The old 24h urgent-exception (on-call SRE grants temporary access without pairing) is not mentioned in the update - status unknown.
