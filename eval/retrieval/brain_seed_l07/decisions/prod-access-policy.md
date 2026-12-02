---
type: DecisionRecord
title: Production Access Policy (BTS-Synthetic)
description: Three prod access levels, read-only request steps, urgent 24h exception, quarterly review.
status: superseded
truth_state: superseded
verified: true
source: /workspace/docs/round1/access-policy.md
last_verified: 2026-12-02
tags: [institutional-memory, decisionrecord]
effective_date: 2026-01
owner: Maya Singh, Head of Security
author: institutional-memory-agent/session1
timestamp: "2026-12-02T23:52:50Z"
superseded_by: /decisions/prod-access-policy-2026-05.md
superseded_reason: "2026-05-15 update by Maya Singh & Carlos Mendes replaces SRE pairing with online cert + JIT IAM access, tenure 2 wks -> 3 working days (pairing backlog 3 wks, scale 40->280 engineers, SOC2, April incident review)."
---

> **Superseded** by [/decisions/prod-access-policy-2026-05.md](/decisions/prod-access-policy-2026-05.md): 2026-05-15 update by Maya Singh & Carlos Mendes replaces SRE pairing with online cert + JIT IAM access, tenure 2 wks -> 3 working days (pairing backlog 3 wks, scale 40->280 engineers, SOC2, April incident review).

# Production Access Policy (BTS-Synthetic)

Authoritative source for prod access (per the doc itself). Last review 2025-12-15; reviewed quarterly by Security and SRE leads.

## Levels
1. Read-only: 2 weeks tenure + completed pairing session with SRE. Use: debugging, observability, log access.
2. Read-write: 6 weeks tenure + read-only level + tech lead sign-off + SRE sign-off. Use: config changes, restart commands.
3. Privileged: on-call certification (typically 12 weeks). Use: incident response, emergency rollback, IAM changes.

## Standard read-only request
1. Engineer opens ticket in #sre-access-requests.
2. Tags direct manager AND the SRE on rota that week.
3. SRE on rota schedules 30-min pairing session within 2 working days.
4. After pairing, SRE files access via Okta. Provisioning typically within 4 hours.

## Urgent exception
For urgent read-only access (e.g. debugging a P1 incident) the on-call SRE may grant temporary 24-hour access without pairing. Pairing must occur within 5 working days of grant or access is auto-revoked.
