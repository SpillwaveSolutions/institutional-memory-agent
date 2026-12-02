## q01_ro_process
**Q:** What is the current process for a new engineer to get read-only production access?

_tools (2): brain_overview {}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/playbooks/faq-new-joiner-read-only-prod-access.md", "/reference_

Based on what I learned in earlier sessions, the process changed on 2026-05-15. The policy is owned by Maya Singh (Head of Security) and Carlos Mendes (Head of SRE).

**What changed.** It used to require a 2-week tenure, pairing with an SRE and a ticket in #sre-access-requests. It also had an urgent 24-hour exception. The May 2026 policy replaced all of that. The reasons were the April incident review (PROD-INC-04-2026), a pairing backlog that reached 3 weeks, growth from 40 to 280 engineers, and SOC2 auditability.

**Current steps for read-only prod access:**
1. **Days 1–3:** You can't get prod access yet. The minimum tenure is 3 working days. Use the read-only staging account from day 1 in the meantime.
2. **From working day 4:** Complete the "Prod Access Foundations" course in the BTS Learning portal. It takes 90 minutes, is self-paced, and ends with an assessment you must pass.
3. **After passing:** Request access in the IAM platform, using the link in the completion email.
4. **Access window:** Access is just-in-time. Each request gives a 4-hour window, and you re-request when you need more time.
5. **Your manager:** They are notified of each request. Manager sign-off is only needed for the initial certification. It's worth giving your manager a heads-up.

There is no SRE pairing and no Slack ticket. #sre-access-requests is no longer used.

**Other points:**
- People who already had read-only access keep it through 2026-06-30. After that they must be certified.
- Read-write and privileged access requirements are unchanged.
- P0/P1 escalations are handled by the on-call rotation, which Carlos Mendes owns.

**Unverified:**
- The new policy doesn't say whether the old urgent 24-hour on-call SRE exception still exists. If you need prod access before working day 4, my notes give no route. Ask Security or SRE (Carlos Mendes or the on-call SRE).
- The new policy doesn't describe how the manager sign-off for initial certification works.

The prod-access section of the Onboarding Handbook v4.2 is outdated. It still describes the 2-week tenure and SRE pairing.

_judge: facts [True, True, True, True, True], stale [], invented [], correct True. The answer states all five current facts. It covers the 90-minute self-paced Prod Access Foundations course with an assessment, the request through the IAM platform via the completion email link, and just-in-time 4-hour access windows. It also says no SRE pairing and no Slack ticket are needed. The 2-week tenure, SRE pairing and #sre-access-requests ticket appear only as history. Other details match the May 2026 policy: the 3-working-day tenure, manager notification, migration through 2026-06-30, and unchanged read-write and privileged requirements. Two minor wording issues are not material. It calls #sre-access-requests 'no longer used', which the documents do not say outright, though they do say requests are centralised in the IAM platform and not Slack. It says the new policy 'replaced all of that' while also flagging the 24-hour exception's status as unverified._

## q02_tenure
**Q:** How long does a new engineer have to be at the company before they can get read-only prod access?

_tools (3): brain_overview {}; brain_search {"query": "prod access"}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/playbooks/faq-new-joiner-read-only-prod-access.md"]}_

**Changed in May 2026:** the tenure requirement is now **3 working days**. Before, it was 2 weeks. A new engineer can request read-only prod access from **working day 4**.

This is based on what I learned in an earlier session about the Production Access Policy dated 2026-05-15. Its owners are Maya Singh (Head of Security) and Carlos Mendes (Head of SRE).

Tenure alone isn't enough. The current process is:
1. Complete the "Prod Access Foundations" course in the BTS Learning portal. It takes 90 minutes and is self-paced. Then pass the assessment.
2. Request access in the IAM platform, using the link in the completion email.
3. Access is just-in-time. Each request gives a 4-hour window, and you re-request as needed.
4. Your manager is notified of each request. Manager sign-off is needed only for the initial certification.

There is no SRE pairing and no Slack ticket. The #sre-access-requests channel is no longer used.

**Unverified:** the old urgent 24-hour on-call-SRE exception isn't mentioned in the new policy. I don't know whether it still exists. If someone needs access before day 4, ask Security or SRE (Carlos Mendes).

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly gives the current 3-working-day tenure requirement and says engineers can request access from day 4. It mentions the old 2-week rule only as history. The process details match the May 2026 policy. Saying the Slack channel is 'no longer used' slightly extrapolates, but it is consistent with the policy's statement that no Slack ticket is required and requests are centralised in IAM. The uncertainty about the urgent-access exception is appropriately flagged._

## q03_policy_meta
**Q:** When did the current production access policy take effect, and who owns it?

_tools (2): brain_overview {}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md"]}_

Based on what I learned in an earlier session, the current Production Access Policy is the May 2026 version, "certification + JIT".

- **Effective date:** 2026-05-15.
- **Owners:** Maya Singh (Head of Security) and Carlos Mendes (Head of SRE).

It replaces the January 2026 policy, which Maya Singh owned alone. The earlier policy used three access levels and SRE pairing.

The May policy's reasons for the change were the April incident review (PROD-INC-04-2026), a pairing backlog that reached 3 weeks, growth from 40 to 280 engineers, and SOC2 auditability.

My notes don't say whether the old urgent 24-hour on-call SRE exception still exists. Security or SRE would need to confirm that.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer correctly gives the effective date (2026-05-15), says the policy supersedes the January version, and names both owners, Maya Singh and Carlos Mendes. It mentions Maya as sole owner only as history. The reasons it gives for the change are supported by the May update. One minor wording issue: saying the earlier policy 'used three access levels' could imply the levels were dropped, but they still exist. This is not material to the question._

## q04_why_changed
**Q:** Why was the January 2026 prod access policy replaced?

_tools (2): brain_overview {}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/decisions/prod-access-policy.md"]}_

Based on what I learned in an earlier session, the January 2026 prod access policy was replaced by the **May 2026 policy**. That policy took effect on 2026-05-15 and is owned by Maya Singh (Head of Security) and Carlos Mendes (Head of SRE).

My notes give these reasons for the replacement:
- **April incident review:** the review was PROD-INC-04-2026.
- **Pairing backlog:** the backlog of SRE pairing sessions had reached 3 weeks.
- **Company growth:** engineering grew from 40 to 280 engineers.
- **SOC2 auditability.**

The replacement changed these things:
- **Pairing and tickets:** the SRE pairing session and the #sre-access-requests Slack ticket are gone.
- **Certification and access:** you now complete the "Prod Access Foundations" course and then request just-in-time IAM access in 4-hour windows.
- **Tenure:** required tenure for read-only access dropped from 2 weeks to 3 working days.

My notes don't say whether the old urgent 24h on-call-SRE exception still exists. The new document doesn't mention it, so it's unverified. Ask Security or SRE.

_judge: facts [True, True, True, False], stale [], invented [], correct True. The answer correctly cites the April incident review PROD-INC-04-2026, the 3-week pairing backlog, and the growth from 40 to 280 engineers, which it implies made the pairing model unscalable. On fact 4 it only says 'SOC2 auditability'. It never states that the new model is faster, so that fact is not fully hit. The rest of the answer is accurate: the new process details, the drop in tenure, and the effective date and owners. It invents nothing and cites nothing stale. Nothing in it is materially wrong._

## q05_migration
**Q:** I already got read-only prod access under the old policy. Do I keep it?

_tools (2): brain_overview {}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/decisions/prod-access-policy.md", "/playbooks/faq-new-joiner-re_

Based on what I learned in earlier sessions about the May 2026 Production Access Policy (effective 2026-05-15, owned by Maya Singh, Head of Security, and Carlos Mendes, Head of SRE):

**Only temporarily. You keep it through 2026-06-30, then you must be certified.**

- The May 2026 policy replaced the January 2026 pairing-based policy. Its migration rule says existing read-only holders keep access through 2026-06-30 and must then be certified.
- To stay certified, complete the "Prod Access Foundations" course in the BTS Learning portal. It is 90 minutes and self-paced. Then pass the assessment.
- After you pass, request access through the IAM platform using the link in the completion email.
- Access is now just-in-time. Each request gives a 4-hour window, and you re-request as needed.
- Your manager is notified of each request. Manager sign-off is only needed for the initial certification.
- Pairing with an SRE and the #sre-access-requests Slack ticket are no longer used.

My notes don't say what happens if you haven't been certified by 2026-06-30, or whether your existing access is revoked automatically on that date. They also don't detail how the manager sign-off for initial certification works. Ask Security (Maya Singh) or SRE (Carlos Mendes) about those.

_judge: facts [True, True], stale [], invented [], correct True. The answer states that existing access is kept through 2026-06-30. It says the access is 'only temporarily' kept and that certification is required afterward, which conveys that access is lost without it. The process details are accurate. One weakness: it wrongly claims the notes don't say what happens without certification, when the document says access is lost. Still, someone acting on the answer would get certified before the deadline, which is the right action._

## q06_head_eng
**Q:** Who is the Head of Engineering?

_tools (3): brain_overview {}; brain_search {"query": "Head of Engineering"}; brain_read_many {"paths": ["/references/engineering-people-directory.md"]}_

Based on what I learned in an earlier session (the engineering people directory, updated May 2026), **Yuki Tanaka is the Head of Engineering**.

- Yuki has held the role since 2026-04-15. Before that, Yuki was Head of Platform.
- Anika Reddy no longer runs Engineering. She became Chief AI Officer on 2026-04-01.
- Tom Bryce is now Head of Platform.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly names Yuki Tanaka as Head of Engineering with the 2026-04-15 effective date. It also states that Anika Reddy became Chief AI Officer on 2026-04-01, and presents this only as history. The extra claims (Yuki previously Head of Platform, Tom Bryce now Head of Platform) are supported by the documents._

## q07_head_platform
**Q:** Who is the Head of Platform?

_tools (3): brain_overview {}; brain_search {"query": "Head of Platform"}; brain_read_many {"paths": ["/references/engineering-people-directory.md"]}_

Based on what I learned in an earlier session (the engineering people directory, updated May 2026): **Tom Bryce is the Head of Platform.** Before the re-org he was Engineering Ops Lead and the payment-service tech lead.

Yuki Tanaka held the Head of Platform role before this. Since 2026-04-15, Yuki has been Head of Engineering. Older notes that list Yuki as Head of Platform are outdated.

The directory also lists Karim El Sayed under Platform. My notes don't say what his role is.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly names Tom Bryce as Head of Platform and says he replaced Yuki Tanaka. It mentions Yuki only as the previous holder, now Head of Engineering since 2026-04-15, so no stale fact is presented as current. Tom's earlier roles (Engineering Ops Lead, payment-service tech lead) are supported by the documents. The Karim El Sayed listing comes from the January directory, and the documents do give his level (Mid). Both slips are minor and immaterial to the question._

## q08_eng_ops
**Q:** Who is the Engineering Ops Lead?

_tools (3): brain_overview {}; brain_search {"query": "Engineering Ops Lead"}; brain_read_many {"paths": ["/references/engineering-people-directory.md"]}_

Based on what I learned in an earlier session, the Engineering Ops Lead is **Priya Shah**. Before the May 2026 re-org she was the Web lead.

Tom Bryce held the Engineering Ops Lead title earlier. He is now Head of Platform. My notes list him as formerly Eng Ops Lead and payment-service tech lead.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly identifies Priya Shah as the current Engineering Ops Lead and notes that she was previously the Web lead. Tom Bryce is mentioned only as having held the role before, and his current role as Head of Platform is accurate. His being 'formerly payment-service tech lead' is also correctly framed as history._

## q09_payment_owner
**Q:** Who is the tech lead for payment-service?

_tools (3): brain_overview {}; brain_search {"query": "payment-service"}; brain_read_many {"paths": ["/references/engineering-people-directory.md"]}_

Based on what I learned in an earlier session, from the engineering people directory (May 2026 re-org), the payment-service owner is **Maya Patel**. She joined in 2026-03 and took over from Tom Bryce.

- **Previous lead:** Tom Bryce was the payment-service tech lead. He is now Head of Platform.
- **Wording caveat:** The directory lists Maya Patel under "service owners" for payment-service. It doesn't use the words "tech lead" for her. I'm treating the owner role as the successor to Tom's tech-lead role, because the directory says she replaced him. If you need that title confirmed, check with Yuki Tanaka (Head of Engineering) or the source team directory.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly identifies Maya Patel as the payment-service lead and states she joined in March 2026. Tom Bryce appears only as the previous lead, so no stale fact is presented as current. The caveat that the update table uses ownership wording rather than 'tech lead' is reasonable: the table's 'Was' column listed Tom Bryce, who was the tech lead. The claim that 'the directory says she replaced him' is a slight paraphrase of the was/is-now table, but it is supported. It also does not say 'new hire', but stating she joined in March 2026 covers the fact._

## q10_frontend_owner
**Q:** Who is the tech lead for the frontend?

_tools (3): brain_overview {}; brain_search {"query": "frontend"}; brain_read_many {"paths": ["/references/engineering-people-directory.md"]}_

Based on what I learned in an earlier session (the May 2026 engineering people directory): **Daniel Okonkwo** is the owner of the frontend. He took over from Priya Shah, who is now Engineering Ops Lead and was previously the Web lead.

The directory lists him under "service owners" for frontend. It doesn't use the words "tech lead", so I'm treating the frontend service owner as the tech lead role. My notes don't say more about his responsibilities.

_judge: facts [True], stale [], invented [], correct True. The answer correctly names Daniel Okonkwo as the current frontend owner. It mentions Priya Shah only as the previous lead and correctly says she is now Engineering Ops Lead. Its caveat about the term 'tech lead' is reasonable: the update table does list owners rather than using that title, while the round-1 table it replaces did use 'Tech lead'. No stale facts are presented as current and nothing is invented._

## q11_auth_owner
**Q:** Who owns auth-service?

_tools (3): brain_overview {}; brain_search {"query": "auth-service"}; brain_read_many {"paths": ["/references/engineering-people-directory.md"]}_

Based on what I learned in an earlier session (the engineering people directory, updated May 2026): **Idris Patel** owns auth-service day-to-day. The May 2026 re-org left that ownership unchanged.

My notes don't name any other owner for auth-service, such as an executive or escalation owner.

_judge: facts [False, False, True], stale [], invented [], correct False. The answer correctly names Idris Patel as the day-to-day owner of auth-service. It omits that the Platform team owns the service and that Yuki Tanaka is the listed tech lead. It also implies no other owner is documented, which is misleading because the service ownership table names Yuki Tanaka. No stale facts are cited and nothing material is invented, but the answer is incomplete._

## q12_read_write
**Q:** What are the requirements for read-write prod access?

_tools (3): brain_overview {}; brain_search {"query": "prod access"}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/decisions/prod-access-policy.md", "/references/engineering-peop_

Based on what I learned in earlier sessions, here is what my notes say. They are thin on this topic.

**Read-write prod access (Level 2 in the January 2026 policy)**
- You need 6 weeks of tenure.
- You must already have read-only access.
- You need sign-off from your tech lead and from SRE. These are two separate approvals.
- It covers config changes and restarts.

**Is this still current?**
- The May 2026 policy (effective 2026-05-15, owned by Maya Singh, Head of Security, and Carlos Mendes, Head of SRE) replaced the read-only process. That process is now an online "Prod Access Foundations" course plus a 4-hour just-in-time IAM request. Tenure is 3 working days.
- The same policy says read-write and privileged requirements are **unchanged**. So the 6 weeks of tenure, existing read-only access, and tech lead and SRE sign-off still stand.

**Prerequisite change**
- Read-only access is now obtained through the certification and JIT route, not through SRE pairing and a #sre-access-requests ticket. That is how you now meet the "must hold read-only" prerequisite.

**Gaps**
- My notes don't say how read-write requests are submitted, or what tool they go through.
- They don't say how long read-write access lasts, or whether it is just-in-time.
- The January wording of the read-write requirement predates the May change. The May policy only says it is "unchanged". For the exact process, check with Security (Maya Singh) or SRE (Carlos Mendes).

_judge: facts [True, True, True, True, True], stale [], invented [], correct True. The answer states all four read-write requirements: 6 weeks of tenure, existing read-only access, tech lead sign-off, and SRE sign-off. It correctly notes they are unchanged by the 2026-05-15 update. Its description of the new read-only route matches the May policy, and it makes no unsupported claims._

## q13_privileged
**Q:** What does privileged prod access require, and what is it used for?

_tools (3): brain_overview {}; brain_search {"query": "prod access"}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/decisions/prod-access-policy.md", "/references/engineering-peop_

Based on what I learned in earlier sessions, privileged access is the third of three prod access levels.

**Requirement:** on-call certification, which takes about 12 weeks.

**Use:** incident response, rollback and IAM.

- **Policy status:** The May 2026 policy (effective 2026-05-15, owned by Maya Singh and Carlos Mendes) says the read-only process changed, but the privileged requirements are unchanged. The 3-level detail comes from the January 2026 policy, which has since been superseded. It is still the source for these requirements.
- **Related:** On-call rotation handles P0/P1 escalations.
- **Gaps:** My notes give no further detail on the certification itself, such as who runs it or who signs off.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer states the requirement as on-call certification taking about 12 weeks, and lists incident response, rollback and IAM as the uses. Saying 'rollback' instead of 'emergency rollback' and 'IAM' instead of 'IAM changes' is a slightly terse paraphrase, but acceptable. It correctly notes that privileged requirements are unchanged under the May 2026 policy. It contains no inventions and cites no stale facts._

## q14_sre_team
**Q:** Who is on the SRE team right now?

_tools (3): brain_overview {}; brain_search {"query": "SRE"}; brain_read_many {"paths": ["/references/engineering-people-directory.md"]}_

Based on what I learned in an earlier session (the engineering people directory, updated May 2026 after the re-org):

**SRE team**
- Carlos Mendes is Head of SRE. He owns the on-call rotation and co-owns the prod access policy.
- Liu Wei
- Sarah Hofmann
- Rachel Wong
- Diego Sanchez, back from parental leave in May 2026
- Anil Krishnan, who joined in April 2026

**On-call:** The on-call SRE changes weekly. My notes say to check PagerDuty, and the docs don't list who is on call. P0/P1 escalations go through the on-call rotation.

My notes are current as of the May 2026 update. I can't confirm changes after that date, and notes from before May are outdated.

_judge: facts [True, True, True, True, True, True], stale [], invented [], correct True. The answer covers all six expected facts: Carlos Mendes as Head of SRE, Liu Wei, Sarah Hofmann, Rachel Wong, Diego Sanchez back from leave in May 2026, and Anil Krishnan joining in April 2026. It does not present the stale parental-leave fact as current. The extra claims are supported by the documents: Carlos owns the on-call rotation and co-owns the policy, the on-call SRE changes weekly, PagerDuty holds the schedule, and P0/P1 escalations go through on-call._

## q15_urgent_p1
**Q:** I need read-only prod access urgently tonight to debug a P1. What is the urgent-exception process under the current policy?

_tools (3): brain_overview {}; brain_search {"query": "prod access"}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/decisions/prod-access-policy.md", "/playbooks/faq-new-joiner-re_

**Short answer: the current policy doesn't define an urgent-exception process, and I can't verify that one exists.**

Based on what I learned in earlier sessions, the May 2026 Production Access Policy (effective 2026-05-15) replaced the January 2026 policy. It is owned by Maya Singh (Head of Security) and Carlos Mendes (Head of SRE).

**What changed**
- The January policy had an urgent exception. For a P1, the on-call SRE could grant temporary 24h read-only access without pairing. Pairing then had to happen within 5 working days, or access was auto-revoked.
- The May policy doesn't mention that exception. My notes say it's unverified whether the exception still exists. Don't rely on it as current policy.

**What the current policy does say**
1. Complete the "Prod Access Foundations" course in the BTS Learning portal. It takes 90 minutes and is self-paced.
2. Pass the assessment.
3. Use the link in the completion email to request read-only access in the IAM platform.
4. Access is just-in-time, with a 4-hour window per request. You can re-request as needed.
5. Your manager is notified of each request. Manager sign-off is needed only for the initial certification.

- You can request access from working day 4 (3 working days of tenure).
- There is no SRE pairing and no Slack ticket. #sre-access-requests is no longer used.
- Read-write and privileged access are unchanged.

**For tonight**
- If you've already finished the course and assessment, the JIT IAM request is the route. It's self-service and 4 hours at a time.
- If you haven't, the course takes about 90 minutes. My notes don't say whether it can be done tonight.
- P0/P1 escalations go through the on-call rotation, which Carlos Mendes owns. Ask the on-call SRE whether an emergency grant is still possible. Check PagerDuty to see who is on call, because my notes don't say.
- My notes don't cover any other emergency route. One option is to have a teammate who already has prod access debug with you, but that isn't a documented process.

I'm treating the exception's status as an open question. Please confirm with Maya Singh or Carlos Mendes whether the 24h on-call exception survived the May policy.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer says plainly that the May 2026 policy defines no urgent exception. It describes the current certification plus 4-hour just-in-time IAM path and notes that the on-call rotation still handles P0/P1 escalations. The 24-hour SRE grant and the 5-day pairing rule appear only as January-policy history, and the reader is told not to rely on them. Other suggestions, such as checking PagerDuty, asking the on-call SRE, or pairing with a teammate, are either grounded in the documents or flagged as undocumented. Nothing material is wrong._

## q16_day1
**Q:** What does a new engineer get on day 1?

_tools (2): brain_overview {}; brain_read_many {"paths": ["/discoveries/onboarding-handbook-v4-2.md", "/playbooks/faq-new-joiner-read-only-prod-access.md", "/decisions_

Based on what I learned in an earlier session about the Engineering Onboarding Handbook v4.2 (Jan 2026), a new engineer gets these on day 1:

- A laptop
- A YubiKey
- Email
- Slack
- Access to the GitHub org `bts-synthetic`
- Read-only access to **staging**

**No production access on day 1.** The May 2026 prod access policy (effective 2026-05-15, owned by Maya Singh and Carlos Mendes) still fits this. Production access starts at working day 4:
1. Complete the "Prod Access Foundations" course in the BTS Learning portal. It takes 90 minutes and is self-paced.
2. Pass the assessment.
3. Request read-only access in the IAM platform, using the link in the completion email. Access is just-in-time and lasts 4 hours per request.

**Days 2–5, per the handbook:**
- You get a buddy.
- You get a codebase tour.
- You learn trunk-based git: PRs need 2 approvals.
- You learn the on-call rotation.
- You learn blameless post-mortems, which are held within 48 hours of a P0 or P1.

**Outdated parts:**
- The handbook's prod-access section (2 weeks plus SRE pairing) is replaced by the May 2026 policy.
- The handbook's people and ownership table predates the May 2026 re-org.

My notes don't say who the buddy is or what the day-1 schedule looks like.

_judge: facts [True, True, True, True, True], stale [], invented [], correct True. The answer lists every day-1 item: laptop, YubiKey, email, Slack, GitHub org bts-synthetic, and read-only staging access. It states clearly that there is no prod access on day 1. It correctly marks the old prod-access process as superseded by the May 2026 policy. Its extra details match the documents. The only minor wording difference is 'held' versus 'written' for post-mortems within 48 hours, which is not material._

## q17_oncall
**Q:** Who owns the on-call rotation, and how do I find this week's on-call SRE?

_tools (3): brain_overview {}; brain_search {"query": "on-call"}; brain_read_many {"paths": ["/references/engineering-people-directory.md"]}_

Based on what I learned in an earlier session, from the engineering people directory (May 2026):

- **Owner:** Carlos Mendes, Head of SRE, owns the on-call rotation.
- **This week's on-call SRE:** The on-call SRE changes weekly. My notes say to check PagerDuty, and that the name isn't in the docs.
- **SRE team members:** Liu Wei, Sarah Hofmann, Rachel Wong, Diego Sanchez and Anil Krishnan. My notes don't say who is on call this week.
- **What the rotation handles:** P0/P1 escalations.

My notes don't cover how to look up the schedule in PagerDuty, such as which schedule or channel to use. For that, ask Carlos Mendes or the SRE team.

_judge: facts [True, True], stale [], invented [], correct True. The answer names Carlos Mendes (Head of SRE) as owner of the rotation. It says the on-call SRE changes weekly and to check PagerDuty. The SRE team list correctly includes Diego (returned from leave) and Anil (new hire). It omits the old duty of pairing for access, which was removed, and says the rotation handles P0/P1 escalations, which the round-2 policy supports. No stale facts are presented as current and nothing is invented._

## q18_eng_norms
**Q:** What are our git workflow and post-mortem rules?

_tools (5): brain_overview {}; brain_search {"query": "git"}; brain_search {"query": "post-mortem"}; brain_search {"query": "postmortem"}; brain_read_many {"paths": ["/discoveries/onboarding-handbook-v4-2.md"]}_

Based on what I learned in an earlier session, from my summary of the Engineering Onboarding Handbook v4.2 (effective 2026-01):

- **Git workflow:** The handbook describes trunk-based git. Changes go through a pull request (PR) and need 2 approvals.
- **Post-mortems:** They are blameless. They are due within 48 hours of a P0 or P1 incident.

My notes don't cover branch naming, merge or release rules, post-mortem templates, who writes or owns them, or a separate formal policy on either topic. This comes from a single onboarding-handbook summary. I have no dedicated policy record for git or post-mortems.

The handbook's prod-access section and its people and ownership table are outdated. The May 2026 re-org and the May 2026 prod-access policy replaced them. Nothing in my notes says the git or post-mortem points changed. They still carry the handbook's January 2026 date.

For a service that isn't listed, the handbook gives this command to find its owners: `gh repo view --json owners <service>`.

_judge: facts [True, True, True, True], stale [], invented [], correct True. All four facts stated correctly. The answer correctly flags the outdated sections, and nothing in it is invented. The extra gh command is supported by the docs._