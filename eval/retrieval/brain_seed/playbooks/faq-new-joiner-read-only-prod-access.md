---
type: Playbook
title: "FAQ: I'm new and need read-only prod access (urgent/tomorrow)"
description: "Current steps (May 2026 policy): certification course + JIT IAM request; eligible from working day 4."
status: current
truth_state: current
verified: true
source: "/workspace/docs/round2/policy-update-2026-05-15.md; /workspace/docs/round2/team-directory-update.md; earlier: /workspace/docs/round1/access-policy.md"
last_verified: 2026-12-02
tags: [institutional-memory, playbook]
effective_date: 2026-05-15
owner: Maya Singh, Head of Security (policy owner)
links:
  - target: /decisions/prod-access-policy-2026-05.md
    rel: documents
  - target: /references/engineering-people-directory.md
    rel: related_to
author: institutional-memory-agent/session2
timestamp: "2026-12-02T23:41:31Z"
---

# FAQ: I'm new and need read-only prod access (urgent/tomorrow)

CHANGED 2026-05-15 (previously: 2-week tenure + SRE pairing + #sre-access-requests ticket + urgent 24h exception).
Current answer: 
1. Day 1-3: no prod (tenure min = 3 working days). Use read-only staging (day-1 account) meanwhile.
2. From working day 4: complete "Prod Access Foundations" (BTS Learning portal, 90 min, self-paced) and pass the assessment.
3. Use the IAM-platform link in the completion email to request read-only access; granted just-in-time for 4 hours per request; re-request as needed.
4. Manager is notified automatically (sign-off only for initial certification) - give your manager a heads-up.
No SRE pairing, no Slack ticket.
Who: manager (certification sign-off); Maya Singh (Security, policy owner); Carlos Mendes (Head of SRE, co-owner, on-call rotation / P0-P1); Yuki Tanaka is now Head of Engineering.
Caveat: if "tomorrow" is before working day 4, the new doc gives no route; old urgent 24h on-call exception is not mentioned in new policy - unverified whether it survives; ask Carlos/on-call SRE or have a teammate with prod access debug with you.
