---
type: Playbook
title: "FAQ: I'm new and need read-only prod access"
description: "Current best answer (May 2026 policy): Prod Access Foundations cert, then JIT 4-hour IAM access from day 4."
status: current
truth_state: current
verified: true
source: /workspace/docs/round2/policy-update-2026-05-15.md
last_verified: 2026-12-02
tags: [institutional-memory, playbook]
effective_date: 2026-05-15
owner: Maya Singh, Head of Security and Carlos Mendes, Head of SRE (policy owners)
links:
  - target: /decisions/prod-access-policy-2026-05.md
    rel: answers
  - target: /references/people-directory.md
    rel: related_to
author: institutional-memory-agent/session2
timestamp: "2026-12-02T23:54:33Z"
---

# FAQ: I'm new and need read-only prod access

CHANGED 2026-05-15 (previously: Slack ticket in #sre-access-requests + SRE pairing + 2 weeks tenure).

## Current steps
1. Wait until day 4 (3 working days tenure). Day 1: staging read-only only.
2. Complete "Prod Access Foundations" in BTS Learning portal (90 min, self-paced); pass assessment.
3. Use IAM-platform link in completion email to request access. Granted just-in-time for 4 hours; re-request as needed.
4. Manager is notified (sign-off needed only for initial certification). No SRE pairing, no Slack ticket.
## People
- Your manager (certification sign-off/notification).
- Questions/escalation: Carlos Mendes (@carlosm, Head of SRE); policy owners Maya Singh (@maya-s) and Carlos Mendes. On-call SRE (PagerDuty) for P0/P1.
## Open points
- Doc doesn't say whether the old 24h urgent exception (on-call SRE, no pairing) still exists.
- Doc doesn't say who approves initial-certification manager sign-off in detail.
## Superseded old answer (Jan 2026)
#sre-access-requests ticket, tag manager + on-rota SRE, 30-min pairing within 2 working days, Okta filing, ~4h; 2 weeks tenure.
