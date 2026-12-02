---
type: DecisionRecord
title: Production Access Policy (Jan 2026)
description: Three prod access levels, eligibility, read-only request steps, and urgent 24h exception.
status: superseded
truth_state: superseded
verified: true
source: /mnt/session/uploads/workspace/docs/round1/access-policy.md
last_verified: 2026-12-02
tags: [institutional-memory, decisionrecord]
effective_date: 2026-01
owner: Maya Singh, Head of Security
author: institutional-memory-agent/session1
timestamp: "2026-12-02T23:09:36Z"
superseded_by: /decisions/prod-access-policy-2026-05.md
superseded_reason: "2026-05-15 update by Security+SRE: certification + JIT replaces SRE pairing; tenure 2 weeks -> 3 working days."
---

> **Superseded** by [/decisions/prod-access-policy-2026-05.md](/decisions/prod-access-policy-2026-05.md): 2026-05-15 update by Security+SRE: certification + JIT replaces SRE pairing; tenure 2 weeks -> 3 working days.

# Production Access Policy (Jan 2026)

Authoritative source for prod access at BTS-Synthetic. Reviewed quarterly by Security + SRE leads (last review 2025-12-15).

Levels:
1. Read-only: 2 weeks tenure + completed pairing session with SRE. For debugging/observability/logs.
2. Read-write: 6 weeks + read-only + tech lead sign-off + SRE sign-off. Config changes, restarts.
3. Privileged: on-call certification (~12 weeks). Incident response, rollback, IAM.

Standard read-only request:
1. Open ticket in #sre-access-requests.
2. Tag direct manager AND the SRE on rota that week.
3. SRE schedules 30-min pairing within 2 working days.
4. After pairing SRE files access via Okta; provisioning ~4 hours.

Urgent exception: for urgent read-only (e.g. P1 incident) the on-call SRE may grant temporary 24h access without pairing. Pairing must occur within 5 working days or access auto-revokes.

Minor wording differences in onboarding handbook v4.2 (says "IAM tool", "4 working hours", read-write needs only SRE sign-off); the policy is authoritative.
