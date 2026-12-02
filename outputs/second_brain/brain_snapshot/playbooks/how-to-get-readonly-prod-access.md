---
type: Playbook
title: "FAQ: New joiner needs read-only prod access"
description: "Current best answer (May 2026 policy): 3 working days, Prod Access Foundations course, JIT IAM request."
status: current
truth_state: current
verified: true
source: /mnt/session/uploads/workspace/docs/round2/policy-update-2026-05-15.md
last_verified: 2026-12-02
tags: [institutional-memory, playbook]
effective_date: 2026-05-15
owner: Maya Singh and Carlos Mendes
links:
  - target: /decisions/prod-access-policy-2026-05.md
    rel: documents
  - target: /references/people-and-roles.md
    rel: related_to
author: institutional-memory-agent/session2
timestamp: "2026-12-02T23:11:18Z"
---

# FAQ: New joiner needs read-only prod access

CHANGED 2026-05-15 (previously: 2 weeks tenure + SRE pairing + #sre-access-requests ticket + Okta).
Now:
1. Wait until day 4 (3 working days tenure). Before that, use staging read-only (granted day 1).
2. Complete "Prod Access Foundations" (BTS Learning portal, 90 min) and pass the assessment.
3. Request access in the IAM platform via link in completion email; get a 4-hour JIT window; re-request as needed.
4. Manager is notified automatically; manager signs off only on the initial certification.
No SRE pairing, no Slack ticket.
Urgent/P1: old 24h on-call exception not mentioned in new policy - unverified; ask on-call SRE (PagerDuty) / Carlos Mendes (Head of SRE). Policy owners: Maya Singh, Carlos Mendes.
If under 3 working days: debug in staging or pair with a teammate who has access.
