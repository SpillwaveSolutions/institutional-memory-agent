---
type: Reference
title: People directory and roles (updated May 2026)
description: Engineering leadership, SRE, Platform team, service ownership after May 2026 re-org; Slack handles.
status: current
truth_state: current
verified: true
source: /workspace/docs/round1/team-directory.md; /workspace/docs/round2/team-directory-update.md
last_verified: 2026-12-02
tags: [institutional-memory, reference]
effective_date: 2026-05
owner: Not stated
links:
  - target: /decisions/prod-access-policy-2026-05.md
    rel: related_to
author: institutional-memory-agent/session2
timestamp: "2026-12-02T23:54:32Z"
---

# People directory and roles (updated May 2026)

## CURRENT (per May 2026 team-directory update; notes before May 2026 are out of date)
- Anika Reddy: now Chief AI Officer (effective 2026-04-01); no longer manages Engineering day-to-day. (@anika)
- Yuki Tanaka: Head of Engineering (effective 2026-04-15). (@yuki)
- Tom Bryce: Head of Platform (promoted, replaces Yuki). (@tomb)
- Carlos Mendes: Head of SRE (unchanged), Lisbon, owns on-call rotation. (@carlosm)
- Maya Singh: Head of Security (unchanged), Bangalore, co-owns prod access policy. (@maya-s)
- Priya Shah: Engineering Ops Lead (moved from leading Web team; role previously Tom's).

## SRE team
Liu Wei (2023); Sarah Hofmann (2024); Rachel Wong (2025); Diego Sanchez (2025; returned from parental leave May 2026 - now available); Anil Krishnan (joined April 2026).

## Platform team (Jan 2026 listing; not updated by May doc)
Idris Patel (Senior, 2023, owns auth-service day-to-day); Karim El Sayed (Mid, 2024). Lead was Yuki Tanaka; Head of Platform is now Tom Bryce.

## Service ownership
| Service | Was | Now |
| payment-service | Tom Bryce (Payments) | Maya Patel (new hire, joined 2026-03) |
| frontend | Priya Shah | Daniel Okonkwo |
| auth-service, signing-service, tenant-config-service | Yuki Tanaka (Platform) | "unchanged" per doc (doc doesn't say whether owner name moves to Tom Bryce as new Head of Platform) |
Others: gh repo view --json owners <service>.

## On-call
SRE rotation owned by Carlos Mendes; weekly schedule in PagerDuty. On-call handles P0/P1 escalations.

## Superseded (Jan 2026)
Anika Reddy = Head of Engineering; Yuki = Head of Platform; Tom Bryce = Eng Ops Lead & payment-service tech lead; Diego Sanchez on leave through July 2026.
