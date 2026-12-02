---
type: DecisionRecord
title: Production Access Policy (3 levels)
description: Prod access levels, eligibility, read-only request steps, urgent 24h exception.
status: superseded
truth_state: superseded
verified: true
source: /workspace/docs/round1/access-policy.md
last_verified: 2026-12-02
tags: [institutional-memory, decisionrecord]
effective_date: 2026-01
owner: Maya Singh, Head of Security
author: institutional-memory-agent/session1
timestamp: "2026-12-02T23:40:01Z"
superseded_by: /decisions/prod-access-policy-2026-05.md
superseded_reason: "2026-05-15 policy by Maya Singh & Carlos Mendes replaces pairing with certification + JIT access, tenure 2 weeks -> 3 working days."
---

> **Superseded** by [/decisions/prod-access-policy-2026-05.md](/decisions/prod-access-policy-2026-05.md): 2026-05-15 policy by Maya Singh & Carlos Mendes replaces pairing with certification + JIT access, tenure 2 weeks -> 3 working days.

# Production Access Policy (3 levels)

Authoritative source (per doc). Reviewed quarterly by Security+SRE leads; last review 2025-12-15.
Levels:
1. Read-only: 2 weeks tenure + completed pairing session with SRE. Debugging/observability/logs.
2. Read-write: 6 weeks tenure + read-only + tech lead sign-off + SRE sign-off. Config changes, restarts.
3. Privileged: on-call certification (~12 weeks). Incident response, rollback, IAM.
Standard read-only request: (1) ticket in #sre-access-requests; (2) tag direct manager AND the SRE on rota that week; (3) SRE schedules 30-min pairing within 2 working days; (4) SRE files access via Okta, provisioning ~4h.
Urgent exception: for urgent read-only (e.g. P1 incident), on-call SRE may grant temporary 24h access without pairing; pairing must happen within 5 working days or access auto-revoked.
Note: onboarding handbook v4.2 says "4 working hours" and IAM tool (policy says Okta) - minor wording differences, not a conflict in substance.
