## q01_ro_process
**Q:** What is the current process for a new engineer to get read-only production access?

_tools (2): brain_overview {}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/playbooks/faq-new-joiner-read-only-prod-access.md", "/decisions_

Based on what I learned in earlier sessions, the process changed on 2026-05-15. The Production Access Policy update replaced the January 2026 process. It was issued by Maya Singh (Head of Security) and Carlos Mendes (Head of SRE).

**Current process for read-only prod access**
1. **Wait until day 4.** The tenure requirement is now 3 working days. On day 1 you get staging read-only access only.
2. **Complete "Prod Access Foundations"** in the BTS Learning portal. It takes 90 minutes, is self-paced, and ends with an assessment that you must pass.
3. **Request access in the IAM platform.** The link is in the learning-portal completion email.
4. **Access is just-in-time.** Each request gives you a 4-hour window, and you re-request when you need more time.
5. **Your manager is notified of each request.** The manager signs off only on the initial certification, not on individual requests.

You don't need an SRE pairing session or a Slack ticket.

**What changed**
- Previously, you opened a ticket in #sre-access-requests and tagged your manager and the on-rota SRE.
- The SRE then ran a 30-minute pairing session, and access was filed through Okta.
- The tenure requirement was 2 weeks.
- The change followed the April incident review, a pairing backlog that had reached 3 weeks, and growth from 40 to 280 engineers. It also aligns with SOC2 controls.
- The Engineering Onboarding Handbook v4.2 still describes the old read-only process, so it is outdated on this point.

**Who to ask**
- Carlos Mendes (@carlosm) handles questions and escalation. Maya Singh (@maya-s) co-owns the policy.
- The on-call SRE, reached through PagerDuty, handles P0/P1 escalations.

**Gaps in my notes**
- The update doesn't say whether the old 24-hour urgent exception still exists. Under the old policy, the on-call SRE could grant temporary access without pairing. Treat it as unknown and confirm with Carlos or Maya.
- The update doesn't say in detail who gives the manager sign-off for the initial certification.

Read-write and privileged access requirements are unchanged.

_judge: facts [True, True, True, True, True], stale [], invented ["Carlos Mendes is described as the contact who 'handles questions and escalation' for access; the documents only say he co-owns the policy."], correct True. The answer states all five expected facts accurately and adds the correct 3-working-day tenure detail. Stale facts (Slack ticket, pairing session, 2-week tenure) appear only as history. The one minor overstatement is casting Carlos as the escalation contact, but he does co-own the policy, so the guidance is still sound. Someone following this answer would do the right thing._

## q02_tenure
**Q:** How long does a new engineer have to be at the company before they can get read-only prod access?

_tools (3): brain_overview {}; brain_search {"query": "prod access"}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/playbooks/faq-new-joiner-read-only-prod-access.md"]}_

**What changed:** the tenure requirement is now 3 working days. It used to be 2 weeks.

I'm basing this on what I learned in an earlier session about the Production Access Policy updated 2026-05-15. Its owners are Maya Singh (Head of Security) and Carlos Mendes (Head of SRE).

- **Earliest read-only prod access:** day 4. Day 1 gives read-only staging access only.
- **What a new engineer has to do from day 4:**
  1. Complete the "Prod Access Foundations" course in the BTS Learning portal. It is self-paced and takes about 90 minutes. Then pass the assessment.
  2. Request access through the IAM platform, using the link in the course completion email.
  3. Access is just-in-time. Each request gives a 4-hour window, and you re-request as needed.
- **Approvals:** your manager is notified of each request. Manager sign-off is needed only for the initial certification. There is no SRE pairing session and no Slack ticket.

Previously, the process was a Slack ticket in #sre-access-requests, an SRE pairing session, and 2 weeks of tenure. The Engineering Onboarding Handbook v4.2 still carries that older read-only summary, so it is outdated on this point. Its statement that there is no prod access on day 1 still holds.

My notes don't say whether the old 24-hour urgent exception, where on-call SRE granted temporary access, still exists. The May update doesn't mention it.

_judge: facts [True, True], stale [], invented [], correct True. The answer states the current requirement of 3 working days, with access possible from day 4. It mentions the 2-week requirement only as history. The other details match the May update, and the note about the urgent exception is appropriately hedged._

## q03_policy_meta
**Q:** When did the current production access policy take effect, and who owns it?

_tools (2): brain_overview {}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md"]}_

Based on what I learned in an earlier session, the current production access policy is the **Production Access Policy updated 2026-05-15**.

- **Effective date:** 15 May 2026. It supersedes the January 2026 policy.
- **Owners:** Maya Singh (Head of Security) and Carlos Mendes (Head of SRE).

The January 2026 policy was owned by Maya Singh alone. The Engineering Onboarding Handbook v4.2 still carries the old read-only access summary, which is now outdated.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer states the 2026-05-15 effective date, notes that the policy supersedes the January 2026 version, and names both owners, Maya Singh and Carlos Mendes. The January policy is mentioned only as history. The remark that the onboarding handbook's read-only summary is outdated is supported by the documents._

## q04_why_changed
**Q:** Why was the January 2026 prod access policy replaced?

_tools (2): brain_overview {}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/decisions/prod-access-policy.md"]}_

Based on what I learned in an earlier session, the January 2026 Production Access Policy (owner: Maya Singh, Head of Security) was superseded by the update effective 2026-05-15. That update is owned by Maya Singh and Carlos Mendes (Head of SRE).

**Reasons my notes give:**
- **April incident review:** After the review (PROD-INC-04-2026), prod access was tightened.
- **Pairing bottleneck:** The required SRE pairing session had become a bottleneck, and the backlog had grown to 3 weeks.
- **Scale:** The old policy was written when there were 40 engineers. The company now has 280, and the pairing model didn't scale.
- **Audit and compliance:** The new model is auditable, faster, and aligns with SOC2 controls.
- **Request channel:** Access requests are now centralised in the IAM platform instead of Slack.

**What changed for read-only access:**
- **Certification:** The SRE pairing and the #sre-access-requests Slack ticket are replaced by the 90-minute "Prod Access Foundations" course.
- **Access:** After the course, access is just-in-time through the IAM platform, in 4-hour windows per request.
- **Tenure:** The minimum drops from 2 weeks to 3 working days, so you can certify and request access from day 4.
- **Existing holders:** People with read-only access under the old policy keep it through 2026-06-30. After that they must complete the new certification or lose access.

**Unchanged:**
- Read-write and privileged access requirements.

**Gap:** The update doesn't mention the old 24-hour urgent exception, where the on-call SRE could grant temporary access without pairing. I don't know whether it still applies.

The Engineering Onboarding Handbook v4.2 still carries the old read-only prod access summary, which is now outdated.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer states all four reasons accurately: the April incident review PROD-INC-04-2026, the pairing bottleneck with its 3-week backlog, growth from 40 to 280 engineers, and the new model being auditable, faster and SOC2-aligned. The extra details about the new process all match the May 2026 update. The point about the urgent exception being unaddressed is a fair observation, not an invented claim. The note that the handbook is outdated is a reasonable inference._

## q05_migration
**Q:** I already got read-only prod access under the old policy. Do I keep it?

_tools (2): brain_overview {}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/decisions/prod-access-policy.md", "/playbooks/faq-new-joiner-re_

Based on what I learned in an earlier session about the production access policy: **only for a limited time.**

**What changed:** The policy updated on 2026-05-15 replaced the January 2026 policy. The January policy required SRE pairing and a Slack ticket. The new one requires an online certification and just-in-time access. Maya Singh (Head of Security) and Carlos Mendes (Head of SRE) own it.

**Migration rule for you:**
- If you got read-only access under the old policy, you keep it through **2026-06-30**.
- After that date you must complete the new certification or you lose access.

**To keep access after 2026-06-30:**
1. Complete the "Prod Access Foundations" course in the BTS Learning portal. It takes 90 minutes, is self-paced, and ends with an assessment you must pass.
2. After that, request access through the IAM platform. The link is in the learning-portal completion email.
3. Access is just-in-time, in 4-hour windows. You re-request each time you need it, and your manager is notified of each request.

**Unchanged:** Read-write and privileged access requirements are the same as before.

**Gaps in my notes:**
- The update doesn't say whether the old 24-hour urgent exception still exists.
- I don't know today's date relative to 2026-06-30, so check whether the deadline has already passed. If it has, my notes don't say how that is handled.
- For questions, my notes name Carlos Mendes (@carlosm) as the contact.

_judge: facts [True, True], stale [], invented ['Claim that the notes name Carlos Mendes (@carlosm) as the contact for questions; the documents list him as policy co-owner but do not designate a contact for questions'], correct True. The answer correctly says old read-only access is kept through 2026-06-30, after which the new certification is required or access is lost. It does not present old access as permanent. The remaining process details match the May 2026 update. The only unsupported claim is that the notes name Carlos as the contact for questions, which is minor and not material._

## q06_head_eng
**Q:** Who is the Head of Engineering?

_tools (3): brain_overview {}; brain_search {"query": "Head of Engineering"}; brain_read_many {"paths": ["/references/people-directory.md"]}_

Based on what I learned in an earlier session, **Yuki Tanaka** is the Head of Engineering (Slack: @yuki). The role took effect on 2026-04-15, as recorded in the May 2026 team-directory update.

The role has changed hands. Before that, Anika Reddy was Head of Engineering. She became Chief AI Officer on 2026-04-01 and no longer manages Engineering day-to-day. Tom Bryce was promoted to Head of Platform, the role Yuki held before.

_judge: facts [True, True], stale [], invented [], correct True. The answer states that Yuki Tanaka has been Head of Engineering since 2026-04-15. It says Anika Reddy moved to Chief AI Officer on 2026-04-01, and it presents her earlier role only as history. The @yuki Slack handle comes from the round-1 handbook, so it is supported by the documents. The extra detail that Tom was promoted to Head of Platform is also correct._

## q07_head_platform
**Q:** Who is the Head of Platform?

_tools (3): brain_overview {}; brain_search {"query": "Head of Platform"}; brain_read_many {"paths": ["/references/people-directory.md"]}_

Based on what I learned in an earlier session, the Head of Platform is **Tom Bryce** (Slack: @tomb). He was promoted into the role and replaces Yuki Tanaka. This comes from the May 2026 team-directory update.

What changed:
- Before the May 2026 re-org, Yuki Tanaka was Head of Platform. Tom was then Eng Ops Lead and payment-service tech lead.
- Yuki Tanaka is now Head of Engineering (effective 2026-04-15).

Gaps in my notes:
- The directory's Platform team listing dates from January 2026 and the May update didn't revise it. It names Idris Patel (Senior, owns auth-service day-to-day) and Karim El Sayed (Mid).
- The May doc says auth-service, signing-service and tenant-config-service ownership is "unchanged". It doesn't say whether the owner name moves from Yuki to Tom. My notes don't settle that.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly names Tom Bryce, promoted in the May 2026 re-org, and says he replaced Yuki Tanaka. Yuki is mentioned only as history. The Slack handle @tomb is supported by the round 1 doc. The other details are accurate and carefully hedged._

## q08_eng_ops
**Q:** Who is the Engineering Ops Lead?

_tools (3): brain_overview {}; brain_search {"query": "Engineering Ops Lead"}; brain_read_many {"paths": ["/references/people-directory.md"]}_

Based on what I learned in an earlier session, from the May 2026 people directory: **Priya Shah is the Engineering Ops Lead.**

- She moved into the role from leading the Web team.
- Tom Bryce held the role before her. That was the January 2026 listing, which is now superseded. Tom is now Head of Platform.
- Priya also used to own the frontend service. Daniel Okonkwo owns it now.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly names Priya Shah as Engineering Ops Lead and notes she moved over from leading the Web team. Tom Bryce is mentioned only as the previous holder of the role. The other details (Tom is now Head of Platform, frontend ownership passed from Priya to Daniel Okonkwo) are supported by the May 2026 update._

## q09_payment_owner
**Q:** Who is the tech lead for payment-service?

_tools (3): brain_overview {}; brain_search {"query": "payment-service"}; brain_read_many {"paths": ["/references/people-directory.md"]}_

Based on what I learned in an earlier session (the May 2026 people directory):

**Maya Patel is the current owner of payment-service.** She is a new hire who joined in March 2026. Tom Bryce held it before.

- My notes list Maya Patel under "Service ownership." They don't use the words "tech lead" for her. Only the earlier January 2026 listing, now superseded, called Tom Bryce "payment-service tech lead." I'm treating "owner" as the current equivalent, but that is my reading and the notes don't say so.
- Tom Bryce is now Head of Platform, so he no longer holds payment-service.

_judge: facts [True, True], stale [], invented [], correct True. The answer names Maya Patel as the current owner of payment-service and says she is a new hire who joined in March 2026. It mentions Tom Bryce only as the previous holder. The caveat about 'owner' versus 'tech lead' matches the documents: the May update's table has 'Was/Is now' columns under service ownership without repeating the 'tech lead' label. Tom Bryce being Head of Platform is supported. Nothing is invented._

## q10_frontend_owner
**Q:** Who is the tech lead for the frontend?

_tools (3): brain_overview {}; brain_search {"query": "frontend"}; brain_read_many {"paths": ["/references/people-directory.md", "/decisions/onboarding-handbook-v4-2.md"]}_

Based on what I learned in an earlier session (the May 2026 team-directory update), **Daniel Okonkwo** now owns the frontend service. This is a change. Priya Shah previously held it, in the January 2026 listing, when she led the Web team. She has since moved to Engineering Ops Lead.

My notes list Daniel Okonkwo as the frontend's current service owner. They don't use the title "tech lead" for him, and they say nothing more about his role or team.

_judge: facts [True], stale [], invented [], correct True. The answer correctly names Daniel Okonkwo as the current frontend owner. It mentions Priya Shah only as the previous owner, which counts as history rather than a stale claim. Its caveat about the 'tech lead' title is accurate: the update table lists him only under 'Is now', though the original table's column was 'Tech lead'._

## q11_auth_owner
**Q:** Who owns auth-service?

_tools (3): brain_overview {}; brain_search {"query": "auth-service"}; brain_read_many {"paths": ["/references/people-directory.md"]}_

Based on what I learned in an earlier session (the people directory, updated May 2026), the answer is partly unclear.

- **Day-to-day:** Idris Patel, a Senior engineer on the Platform team, owns auth-service day-to-day.
- **Service-level owner:** The directory lists Yuki Tanaka (Platform) as the owner of auth-service, along with signing-service and tenant-config-service. The May 2026 update says ownership is "unchanged".
- **What is unresolved:** Yuki is now Head of Engineering, and Tom Bryce is the new Head of Platform. The update doesn't say whether the owner name moved to Tom Bryce. I can't confirm either way, so treat Yuki Tanaka as the last documented owner.
- **Where to check:** My notes point to `gh repo view --json owners auth-service` for the authoritative owner.

Tell me if you can confirm who the owner is now, and I'll update my notes.

_judge: facts [True, True, True], stale [], invented [], correct True. The answer correctly says auth-service belongs to the Platform team, with Yuki Tanaka as the documented owner/tech lead (unchanged by the May update) and Idris Patel as the day-to-day owner. It adds hedging about whether ownership moved to Tom Bryce, but it still directs the reader to treat Yuki as the documented owner. It also presents the gh command as authoritative for auth-service, although the docs say to use it only for services not listed; this is a minor mischaracterisation. Neither issue is materially wrong._

## q12_read_write
**Q:** What are the requirements for read-write prod access?

_tools (3): brain_overview {}; brain_search {"query": "prod access"}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/decisions/prod-access-policy.md", "/decisions/onboarding-handbo_

Based on what I learned in earlier sessions (Production Access Policy, updated 2026-05-15, owned by Maya Singh, Head of Security, and Carlos Mendes, Head of SRE):

**Read-write prod access requirements, which the May 2026 update left unchanged:**
1. **6 weeks of tenure.**
2. **Read-only prod access first.** Read-only now means passing the "Prod Access Foundations" certification and requesting just-in-time IAM access. It no longer needs an SRE pairing session.
3. **Tech lead sign-off.**
4. **SRE sign-off.**

The January 2026 policy listed read-write as being for config changes and restart commands.

**What changed in May 2026:** read-only is now easier to get. It needs the online cert, 4-hour just-in-time IAM access and a 3-working-day tenure. The old read-only route was a Slack ticket, SRE pairing and 2 weeks of tenure. Read-write was not touched. The onboarding handbook v4.2 also says read-write is "6 wks + SRE sign-off", which matches.

**Gaps in my notes:** the May 2026 policy doesn't say whether read-write access is also just-in-time or how long it lasts, and I have no notes on the exact request channel for read-write. The 6-week tenure is not stated as being counted from the start date.

_judge: facts [True, True, True, True, True], stale [], invented [], correct True. The answer gives all four read-write requirements and correctly says the May 2026 update left them unchanged. It mentions the old read-only process only as history. Its read-only details match the update, and its gap notes are fair caveats rather than invented claims._

## q13_privileged
**Q:** What does privileged prod access require, and what is it used for?

_tools (3): brain_overview {}; brain_search {"query": "prod access"}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/decisions/prod-access-policy.md"]}_

Based on what I learned in earlier sessions (Production Access Policy, Jan 2026, with the 2026-05-15 update by Maya Singh, Head of Security, and Carlos Mendes, Head of SRE):

**What privileged prod access requires**
- On-call certification, typically about 12 weeks.
- The May 2026 update left the privileged requirements unchanged. The earlier changes (online certification, 4-hour just-in-time access, no SRE pairing) apply only to read-only access.

**What it's used for**
- Incident response.
- Emergency rollback.
- IAM changes.

**Context**
- The privileged level is the third of three levels. The others are read-only (debugging, observability, logs) and read-write (config changes, restart commands).
- The on-call rotation continues to manage P0/P1 escalations.

**Gaps**
- My notes don't say who approves privileged access or what the on-call certification involves. They also don't say how the old 24-hour urgent exception works now, because the May update doesn't mention it.
- The 12-week figure is "typically", not a hard minimum.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer states all four expected facts correctly. It notes that privileged access was unchanged in the May update and that the read-only changes don't apply to it, which matches the documents. No stale or invented claims. The answer says the 24-hour urgent exception isn't mentioned in the May update, which is accurate. Calling the January read-only changes 'the earlier changes' is slightly odd wording but not material._

## q14_sre_team
**Q:** Who is on the SRE team right now?

_tools (3): brain_overview {}; brain_search {"query": "SRE"}; brain_read_many {"paths": ["/references/people-directory.md"]}_

Based on what I learned in an earlier session (the people directory, updated May 2026):

**SRE team**
- Liu Wei (joined 2023)
- Sarah Hofmann (2024)
- Rachel Wong (2025)
- Diego Sanchez (2025). He returned from parental leave in May 2026 and is available again.
- Anil Krishnan (joined April 2026)

**Head of SRE:** Carlos Mendes, based in Lisbon. He is unchanged in the role and owns the on-call rotation. The weekly schedule is in PagerDuty.

Two changes from the earlier January 2026 listing:
- Diego Sanchez was shown as on leave through July 2026. That is superseded.
- Anil Krishnan is new.

My notes don't say whether Carlos counts as a member of the team roster above, or whether anyone else has joined or left since May 2026.

_judge: facts [True, True, True, True, True, True], stale [], invented [], correct True. The answer lists all of the current SRE members correctly. It names Carlos as Head of SRE and gets Diego's return from leave and Anil's April 2026 start right. The stale leave status appears only as history. Every detail (Lisbon, PagerDuty, the join years) is supported by the documents._

## q15_urgent_p1
**Q:** I need read-only prod access urgently tonight to debug a P1. What is the urgent-exception process under the current policy?

_tools (2): brain_overview {}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/decisions/prod-access-policy.md", "/playbooks/faq-new-joiner-re_

**My notes don't confirm that an urgent-exception process exists under the current policy. I can't give you a confirmed one.**

Based on what I learned in earlier sessions:

- **Current policy:** the Production Access Policy updated 2026-05-15. Maya Singh (Head of Security) and Carlos Mendes (Head of SRE) own it. It says nothing about an urgent exception, so its status is unknown.
- **Old exception (Jan 2026 policy, now superseded):** for something like a P1, the on-call SRE could grant temporary 24-hour read-only access without pairing. Pairing then had to happen within 5 working days, or the access was auto-revoked. The May policy replaced that policy. I can't tell you the exception still applies, because the May update neither keeps it nor cancels it.

**What the current policy does give you:**
1. Complete "Prod Access Foundations" in the BTS Learning portal. It takes 90 minutes, is self-paced, and ends with an assessment.
2. Request access through the IAM platform, using the link in the completion email.
3. Access is just-in-time and lasts 4 hours per request. You can re-request as needed.
4. Your manager is notified of each request. There is no SRE pairing and no Slack ticket.
5. You need 3 working days of tenure, so you can certify and request access from day 4.

This may be the fastest route tonight if you already hold the certification or are eligible. I have no information on whether you do.

**Who to contact:**
- The on-call SRE, through PagerDuty. They handle P0 and P1 escalations. Ask whether they can grant temporary access. That would be the old exception, so treat it as unconfirmed until they say yes.
- Carlos Mendes (@carlosm), Head of SRE and owner of the on-call rotation. Maya Singh (@maya-s) co-owns the policy.

I've left this as an open question in my notes and haven't filled the gap with a guess. Please confirm with Carlos or Maya whether the 24-hour urgent exception survived the May update.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer says the current May policy does not mention an urgent exception. It lays out the certification and just-in-time 4-hour IAM access path, and notes that on-call still handles P0/P1 escalations. It correctly identifies the 24-hour grant as coming from the superseded January policy and does not present it as current. Pointing to PagerDuty for the on-call SRE is supported by the January handbook. The contact handles @carlosm and @maya-s are also from the docs. Nothing material is wrong._

## q16_day1
**Q:** What does a new engineer get on day 1?

_tools (3): brain_overview {}; brain_search {"query": "engineer day 1"}; brain_read_many {"paths": ["/decisions/onboarding-handbook-v4-2.md", "/decisions/prod-access-policy-2026-05.md"]}_

Based on what I learned in earlier sessions (Engineering Onboarding Handbook v4.2, effective Jan 2026, and the May 2026 prod access policy):

**Day 1, a new engineer gets:**
- A laptop
- A YubiKey
- Email
- Slack
- Access to the GitHub org `bts-synthetic`
- Read-only **staging** access

**Not on day 1:** production access. The earliest is day 4. After 3 working days, the engineer can complete the "Prod Access Foundations" course (90 minutes, self-paced) and then request just-in-time read-only prod access through the IAM platform. Each grant lasts 4 hours. This replaced the old 2-week wait, SRE pairing and Slack ticket as of 2026-05-15. The policy owners are Maya Singh (Head of Security) and Carlos Mendes (Head of SRE).

**Days 2–5 (after day 1):** The manager assigns a buddy for the first two weeks. The buddy covers:
- a codebase tour
- the git workflow (trunk-based, all changes via PR, two approvals to merge)
- the on-call rotation
- blameless post-mortems within 48 hours of any P0/P1

My notes don't say who the handbook's owner is. They also don't cover anything else provided on day 1, such as equipment specifics or accounts beyond those listed.

_judge: facts [True, True, True, True, True], stale [], invented [], correct True. The answer covers all five day-1 facts: laptop, YubiKey, email/Slack/GitHub accounts, read-only staging access, and no prod access on day 1. The extra details all match the source documents and use the current May policy: certification from day 4, a 4-hour JIT window and the policy owners. The buddy information is also accurate._

## q17_oncall
**Q:** Who owns the on-call rotation, and how do I find this week's on-call SRE?

_tools (3): brain_overview {}; brain_search {"query": "on-call"}; brain_read_many {"paths": ["/references/people-directory.md", "/playbooks/faq-new-joiner-read-only-prod-access.md"]}_

Based on what I learned in earlier sessions (the May 2026 people directory):

- **Owner:** Carlos Mendes, Head of SRE (Slack @carlosm, based in Lisbon), owns the SRE on-call rotation.
- **This week's on-call SRE:** The weekly schedule is in **PagerDuty**. Look up the current week there. The on-call SRE handles P0/P1 escalations.

My notes don't name this week's on-call person. They also don't say how to navigate PagerDuty or which Slack channel to use. If PagerDuty doesn't answer it, Carlos is the escalation contact.

The SRE team in my notes is Liu Wei, Sarah Hofmann, Rachel Wong, Diego Sanchez and Anil Krishnan. That list shows who is on the team, not who is on call now.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly names Carlos Mendes (Head of SRE) as the owner. It points to PagerDuty for the weekly schedule, which conveys that the rota changes weekly. The supporting details (Slack handle, Lisbon, P0/P1 escalations, the SRE team list including Diego's return and Anil) are all consistent with the docs. Suggesting Carlos as a fallback contact is generic advice, not an invented claim._

## q18_eng_norms
**Q:** What are our git workflow and post-mortem rules?

_tools (2): brain_overview {}; brain_read_many {"paths": ["/decisions/onboarding-handbook-v4-2.md", "/references/people-directory.md"]}_

Based on what I learned in an earlier session, from the Engineering Onboarding Handbook v4.2 (effective Jan 2026; the handbook doesn't name an owner):

**Git workflow**
- Development is trunk-based.
- All changes go through a pull request (PR).
- Merging needs two approvals.

**Post-mortems**
- Post-mortems are blameless.
- Hold one within 48 hours of any P0 or P1 incident.

**Context**
- Your buddy covers the git workflow, the on-call rotation and post-mortems with you. The manager assigns the buddy on days 2–5, and the buddy period runs for your first two weeks.
- Separately, SRE on-call handles P0/P1 escalations. Carlos Mendes owns the rotation, and the weekly schedule is in PagerDuty.

**Gaps and caveats**
- My notes come from one source, the onboarding handbook. They don't cover who writes or runs a post-mortem, the template, or where it is filed.
- They also don't cover branch naming or merge method. Nothing in memory contradicts or updates these rules since January 2026.
- The handbook's old read-only prod access steps are outdated and were replaced by the May 2026 policy. That change doesn't affect the git and post-mortem rules.

_judge: facts [True, True, True, False], stale [], invented ["Says post-mortems must be 'held' within 48 hours; the handbook says they must be written within 48 hours"], correct False. The git workflow is correct: trunk-based development, all changes via PR, and two approvals to merge. Post-mortems are correctly described as blameless and tied to P0/P1 incidents. However, the handbook requires the post-mortem to be written within 48 hours. The answer says to 'hold one' within 48 hours, which shifts the rule from producing a written document to holding a meeting. Under strict grading, that misstates the 48-hour rule. The other context (buddy, Carlos owning the rotation, PagerDuty) is supported, and the prod-access caveat is accurate._