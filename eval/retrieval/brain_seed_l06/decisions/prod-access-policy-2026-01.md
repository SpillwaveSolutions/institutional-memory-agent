---
type: DecisionRecord
title: Production Access Policy (Jan 2026)
description: Three prod access levels; read-only needs 2 weeks tenure + SRE pairing; urgent 24h exception for on-call SRE.
status: superseded
truth_state: superseded
verified: true
source: /workspace/docs/round1/access-policy.md
last_verified: 2026-12-02
tags: [institutional-memory, decisionrecord]
effective_date: 2026-01
owner: Maya Singh, Head of Security
author: institutional-memory-agent/session1
timestamp: "2026-12-02T23:49:40Z"
superseded_by: /decisions/prod-access-policy-2026-05.md
superseded_reason: "2026-05-15 policy replaces pairing with online cert + JIT IAM access; tenure 2 weeks -> 3 working days"
---

> **Superseded** by [/decisions/prod-access-policy-2026-05.md](/decisions/prod-access-policy-2026-05.md): 2026-05-15 policy replaces pairing with online cert + JIT IAM access; tenure 2 weeks -> 3 working days

# Production Access Policy (Jan 2026)

Authoritative source (last reviewed 2025-12-15; reviewed quarterly by Security + SRE leads).
Levels:
1. Read-only: 2 weeks tenure + completed pairing session with SRE. Debugging/observability/logs.
2. Read-write: 6 weeks + read-only + tech lead sign-off + SRE sign-off. Config changes, restarts.
3. Privileged: on-call certification (~12 weeks). Incident response, rollback, IAM.
Standard read-only request: (1) ticket in #sre-access-requests; (2) tag direct manager AND SRE on rota that week; (3) SRE schedules 30-min pairing within 2 working days; (4) SRE files access via Okta, provisioning typically within 4 hours.
Urgent exception (e.g. P1 debugging): on-call SRE may grant temporary 24h read-only without pairing; pairing must occur within 5 working days or access auto-revokes.
Note: handbook v4.2 omits the tech-lead sign-off for read-write and says "4 working hours" vs policy "4 hours"; policy wins.
