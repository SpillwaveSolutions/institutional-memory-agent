---
type: DecisionRecord
title: Engineering Onboarding Handbook v4.2
description: Day-1 accounts, buddy period, git/post-mortem norms; prod access summary now OUTDATED for read-only (see 2026-05 policy).
status: current
truth_state: current
verified: true
source: /workspace/docs/round1/onboarding-handbook.md
last_verified: 2026-12-02
tags: [institutional-memory, decisionrecord]
effective_date: 2026-01
owner: Not stated in document
links:
  - target: /decisions/prod-access-policy-2026-05.md
    rel: related_to
author: institutional-memory-agent/session2
timestamp: "2026-12-02T23:54:33Z"
---

# Engineering Onboarding Handbook v4.2

Version 4.2, effective Jan 2026.
- Day 1: laptop, YubiKey, email, Slack, GitHub org bts-synthetic, read-only STAGING access. NO prod access on day 1 (still consistent with new policy: earliest prod is day 4).
- Day 2-5: manager assigns a buddy for first two weeks: codebase tour, git workflow (trunk-based, all changes via PR, two approvals to merge), on-call rotation, blameless post-mortems within 48h of any P0/P1.
- Prod levels: read-write (6 wks + SRE sign-off), privileged (on-call cert, 12 wks) - unchanged by May 2026 update.
- OUTDATED as of 2026-05-15: read-only (2 wks + SRE pairing), #sre-access-requests ticket, SRE files in IAM tool. Replaced by cert + JIT access; see /decisions/prod-access-policy-2026-05.md.
## Service ownership (Jan 2026; see people-directory for May 2026 changes)
payment-service: Payments, Tom Bryce (now Maya Patel) | auth/signing/tenant-config: Platform, Yuki Tanaka | frontend: Web, Priya Shah (now Daniel Okonkwo).
