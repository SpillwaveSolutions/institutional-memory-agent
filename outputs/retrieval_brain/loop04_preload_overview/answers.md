## q01_ro_process
**Q:** What is the current process for a new engineer to get read-only production access?

_tools (1): brain_read_many {"paths": ["/playbooks/faq-new-joiner-read-only-prod-access.md", "/decisions/prod-access-policy-2026-05.md", "/decisions_

Based on what I learned in earlier sessions, the process changed on 2026-05-15. The Production Access Policy of May 2026 (owned by Maya Singh, Head of Security, and Carlos Mendes, Head of SRE) replaced the January 2026 policy.

**Current process for read-only prod access**
1. **Days 1–3:** You can't get prod access yet. The minimum tenure is 3 working days. Until then you have the read-only staging account from day 1.
2. **From working day 4:** Complete the "Prod Access Foundations" course in the BTS Learning portal. It takes 90 minutes, is self-paced, and ends with an assessment you must pass.
3. **After passing:** Use the IAM-platform link in the completion email to request read-only access.
4. **How access works:** It is just-in-time. Each request gives you a 4-hour window, and you re-request when you need more time.
5. **Your manager:** They are notified of each request. They sign off only on the initial certification, so give them a heads-up.

**What no longer applies**
- The 2-week tenure requirement.
- The SRE pairing session.
- The #sre-access-requests Slack ticket.
- The old urgent exception, where on-call SRE could grant 24h access. The new policy doesn't mention it, so I can't confirm whether it still exists. Ask Carlos Mendes or the on-call SRE. The on-call SRE changes weekly, and my notes don't say where to find the current one.

**Other things my notes cover**
- Anyone who already held read-only access keeps it through 2026-06-30 and must then be certified.
- Read-write and privileged access requirements are unchanged.
- The onboarding handbook v4.2 still describes the old 2-week and pairing process, so that section is outdated.
- If you need prod before working day 4, the new policy gives no route.

_judge: facts [True, True, True, True, True], stale [], invented [], correct True. All five expected facts are stated correctly: the course and assessment, 90 minutes self-paced, the IAM link in the completion email, the 4-hour just-in-time window, and no pairing or Slack ticket. Stale items appear only under 'what no longer applies'. Other claims are supported by the documents: 3 working days of tenure, manager notification, the 2026-06-30 migration date, and read-write/privileged access unchanged. Two minor flaws: the urgent exception sits under 'no longer applies' while the answer also hedges that it is uncertain, and the answer misses that the handbook points to PagerDuty for the current on-call SRE. Neither is material._

## q02_tenure
**Q:** How long does a new engineer have to be at the company before they can get read-only prod access?

_tools (1): brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/playbooks/faq-new-joiner-read-only-prod-access.md", "/decisions_

Based on what I learned in an earlier session, the answer changed in May 2026.

**Current policy (effective 2026-05-15):** a new engineer must have **3 working days** of tenure. They can request read-only prod access from **working day 4**.

Before 2026-05-15 the minimum was 2 weeks, plus an SRE pairing session. The policy owners are Maya Singh (Head of Security) and Carlos Mendes (Head of SRE).

Tenure alone isn't enough. From day 4 the engineer must:
1. Complete the "Prod Access Foundations" course in the BTS Learning portal. It is 90 minutes and self-paced. They must pass the assessment.
2. Request access through the IAM platform, using the link in the completion email. Access is just-in-time, for a 4-hour window per request. They can re-request as needed.
3. The manager is notified of each request. Manager sign-off is only needed for the initial certification.

There is no SRE pairing and no Slack ticket. #sre-access-requests is no longer used.

**Caveats:**
- The old urgent 24-hour on-call-SRE exception is not mentioned in the new policy. It's unverified whether it still exists, so ask Security or SRE.
- Until working day 4, the new policy gives no route to prod. New engineers use read-only staging in the meantime.
- The onboarding handbook v4.2 still describes the older prod-access process and is outdated on this point.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly states 3 working days of tenure and that engineers can certify and request access from day 4. The 2-week requirement appears only as the previous policy, not as current. The remaining details match the May 2026 policy, and the caveats are reasonable inferences rather than inventions._

## q03_policy_meta
**Q:** When did the current production access policy take effect, and who owns it?

_tools (1): brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/playbooks/faq-new-joiner-read-only-prod-access.md"]}_

Based on what I learned in an earlier session, the current production access policy (the certification + just-in-time model) took effect on **15 May 2026**.

It has two owners:
- **Maya Singh**, Head of Security
- **Carlos Mendes**, Head of SRE

It replaced the January 2026 three-level policy, which Maya Singh owned alone. The reasons recorded were the April incident review (PROD-INC-04-2026), a pairing backlog that had reached 3 weeks, growth from 40 to 280 engineers, and SOC2 auditability.

My notes don't say whether the old urgent 24-hour on-call SRE exception still exists under the new policy. That is unverified.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer gives the 15 May 2026 effective date, says it replaced the January 2026 policy, and names both owners, Maya Singh and Carlos Mendes. It mentions Maya as sole owner only as history of the old policy. The reasons it cites (the April incident, the 3-week backlog, growth from 40 to 280 engineers, SOC2) all match the documents. Calling the old policy 'three-level' is accurate as a description of that policy._

## q04_why_changed
**Q:** Why was the January 2026 prod access policy replaced?

_tools (1): brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/decisions/prod-access-policy.md", "/playbooks/faq-new-joiner-re_

Based on what I learned in an earlier session, the May 2026 policy replaced the January 2026 policy. It took effect on 2026-05-15 and was issued by Maya Singh (Head of Security) and Carlos Mendes (Head of SRE).

**Reasons for the replacement**
- **April incident review (PROD-INC-04-2026):** this review is cited as a reason. My notes don't say what it found.
- **Pairing backlog:** the SRE pairing step had a backlog of 3 weeks.
- **Growth:** engineering grew from 40 to 280 engineers.
- **SOC2 auditability.**

**What changed**
- **Pairing and tickets:** the required SRE pairing session and the #sre-access-requests Slack ticket were dropped.
- **Replacement process:** read-only access now needs the "Prod Access Foundations" online certification. After that, engineers request just-in-time IAM access in 4-hour windows.
- **Tenure:** the minimum fell from 2 weeks to 3 working days, so you can request from day 4.

**Unverified:** the new policy doesn't say whether the old urgent 24-hour on-call SRE exception still exists. My notes don't cover it, so ask Security or SRE.

_judge: facts [True, True, True, False], stale [], invented [], correct True. The answer correctly cites the April incident review PROD-INC-04-2026, the 3-week SRE pairing backlog, and growth from 40 to 280 engineers. On fact 4 it gives only 'SOC2 auditability' and omits that the new model is faster, so that fact is only partially covered and is marked as missed. No stale facts are presented as current and no unsupported claims were found. The 'What changed' details all match the May update. Nothing material is wrong._

## q05_migration
**Q:** I already got read-only prod access under the old policy. Do I keep it?

_tools (1): brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/decisions/prod-access-policy.md", "/playbooks/faq-new-joiner-re_

Based on what I learned in an earlier session about the May 2026 Production Access Policy (effective 2026-05-15, owned by Maya Singh, Head of Security, and Carlos Mendes, Head of SRE):

**Only temporarily.** Existing read-only holders keep their access through **2026-06-30**. After that date they must be certified under the new process.

To stay certified:
1. Complete the "Prod Access Foundations" course in the BTS Learning portal. It takes 90 minutes and is self-paced.
2. Pass the assessment.
3. Request access in the IAM platform, using the link in the completion email.

Under the new model, access is just-in-time. Each request gives a 4-hour window, and you re-request as needed. Your manager is notified of each request. Manager sign-off applies only to the initial certification.

The old requirements no longer apply to new requests. These were the 2-week tenure, the SRE pairing session and the #sre-access-requests Slack ticket.

My notes don't cover three things:
- Whether holders migrated under the old policy get any other grace or conversion mechanism after 2026-06-30.
- The exact mechanics of the manager sign-off for initial certification.
- Whether the old urgent 24-hour on-call SRE exception still exists. The new policy doesn't mention it, so ask Security or SRE.

If today is already past 2026-06-30, your old access should no longer be valid unless you've been certified. Check with Maya Singh or Carlos Mendes if it's unclear.

_judge: facts [True, True], stale [], invented [], correct True. The answer states both expected facts: existing holders keep access through 2026-06-30, and after that they must complete the new certification or lose access. All the details given match the May policy: the 90-minute self-paced course, the IAM link in the completion email, the 4-hour just-in-time window, manager notification, and manager sign-off only for the initial certification. The answer correctly treats the old requirements as superseded and flags its uncertainties without inventing anything._

## q06_head_eng
**Q:** Who is the Head of Engineering?

_tools (2): brain_read_many {"paths": ["/references/engineering-people-directory.md"]}; brain_search {"query": "Head of Engineering"}_

Based on what I learned in an earlier session (the Engineering leadership directory, updated May 2026), **Yuki Tanaka** is the Head of Engineering. Yuki has held the role since 2026-04-15 and was previously Head of Platform.

This is a change from before the re-org:
- **Anika Reddy** no longer runs Engineering. She has been Chief AI Officer since 2026-04-01.
- **Tom Bryce** is now Head of Platform. He was previously Eng Ops Lead and the payment-service tech lead.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly names Yuki Tanaka as Head of Engineering, effective 2026-04-15. It correctly says Anika Reddy has been Chief AI Officer since 2026-04-01. Anika's former role is mentioned only as history, not as current. The extra details about Tom Bryce are supported by the documents._

## q07_head_platform
**Q:** Who is the Head of Platform?

_tools (2): brain_read_many {"paths": ["/references/engineering-people-directory.md"]}; brain_search {"query": "Platform"}_

Based on what I learned in an earlier session (the May 2026 engineering people directory): **Tom Bryce is the Head of Platform.** Before that he was Engineering Ops Lead and the payment-service tech lead.

What changed in the May 2026 re-org:
- Yuki Tanaka was previously Head of Platform. Since 2026-04-15 they have been Head of Engineering.
- Priya Shah is now Engineering Ops Lead.
- Karim El Sayed is listed under Platform as a key owner. My notes don't say what his role is.

_judge: facts [True, True], stale [], invented ["Karim El Sayed described as a 'key owner' under Platform (docs only list him as a Mid-level Platform engineer)"], correct True. The answer correctly names Tom Bryce as Head of Platform after the May 2026 re-org. It says Yuki Tanaka previously held that role before becoming Head of Engineering, which covers the replacement fact. It mentions Yuki only as history, so no stale fact is presented as current. One unsupported claim: it calls Karim El Sayed a 'key owner' and says his role is unknown, but the docs list him as a Mid-level engineer and never call him an owner. This is peripheral and does not change the answer to the question._

## q08_eng_ops
**Q:** Who is the Engineering Ops Lead?

_tools (2): brain_read_many {"paths": ["/references/engineering-people-directory.md"]}; brain_search {"query": "Engineering Ops Lead"}_

**Priya Shah** is the Engineering Ops Lead. This comes from what I learned in an earlier session, from the engineering people directory (updated May 2026 after the re-org).

- Priya was previously the Web lead. She also used to own the frontend service, which is now Daniel Okonkwo's.
- Tom Bryce held the Eng Ops Lead role before her. He is now Head of Platform, and he was also the payment-service tech lead.

My notes don't give an effective date for Priya's move into the role.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly names Priya Shah and says she was previously the Web lead. Tom is mentioned only as the previous holder of the role, so it is not stale. The other claims are supported by the documents: frontend moving to Daniel, Tom becoming Head of Platform, and Tom having been payment-service tech lead (stated as past). Calling the source the 'people directory' is a slight paraphrase of 'Team Directory Update'._

## q09_payment_owner
**Q:** Who is the tech lead for payment-service?

_tools (2): brain_read_many {"paths": ["/references/engineering-people-directory.md"]}; brain_search {"query": "payment-service"}_

Based on what I learned in an earlier session (the engineering people directory, updated May 2026):

- **The current payment-service owner is Maya Patel.** She joined in March 2026 and took over from Tom Bryce.
- **Previously**, Tom Bryce was the payment-service tech lead. He is now Head of Platform.

My notes list Maya Patel as the "service owner" for payment-service, not as "tech lead". They don't say whether those are the same role. I'm treating her as the current successor, but I can't confirm that the exact title is "tech lead".

_judge: facts [True, True], stale [], invented [], correct True. The answer names Maya Patel as the current payment-service owner and says she joined in March 2026. It mentions Tom Bryce only as the previous tech lead. The hedge about 'owner' versus 'tech lead' is mild, and the docs' service-ownership table maps to tech lead, so the answer is still accurate and actionable. It does not say she is a 'new hire', but stating that she joined in March 2026 conveys the same thing._

## q10_frontend_owner
**Q:** Who is the tech lead for the frontend?

_tools (2): brain_read_many {"paths": ["/references/engineering-people-directory.md"]}; brain_search {"query": "frontend"}_

Based on what I learned in an earlier session (the engineering people directory, updated May 2026):

**Daniel Okonkwo** is the frontend service owner. Priya Shah held that role before him. She is now Engineering Ops Lead.

My notes list him as the "frontend" service owner. They don't use the title "tech lead", so I can't say whether that is formally the same role. They also don't say when Daniel took over.

_judge: facts [True], stale [], invented [], correct True. The answer correctly names Daniel Okonkwo as the current frontend owner. It mentions Priya Shah only as the previous holder of the role, which is accurate, and correctly notes she is now Engineering Ops Lead. The hedge about the 'tech lead' title is reasonable: the update table lists service ownership, and the round-1 table used 'Tech lead' for the same column. No claims go beyond the documents._

## q11_auth_owner
**Q:** Who owns auth-service?

_tools (2): brain_read_many {"paths": ["/references/engineering-people-directory.md"]}; brain_search {"query": "auth-service"}_

Based on what I learned in an earlier session (the Engineering people directory, updated May 2026): **Idris Patel** owns auth-service day-to-day. The directory lists auth-service among the service owners that were "unchanged" in the May 2026 re-org.

My notes don't say who else owns it, such as an executive owner or backup. They also don't name the team it sits in. Karim El Sayed is listed as the Platform owner, but my notes don't link him to auth-service. If you need an escalation path, my notes say P0/P1 escalations go through the on-call SRE rotation, and you check PagerDuty for who is on call.

_judge: facts [False, False, True], stale [], invented ['Karim El Sayed is listed as the Platform owner (the documents list him only as a mid-level Platform engineer; the Platform lead is Yuki Tanaka, now succeeded as Head of Platform by Tom Bryce)', "The claim that the May 2026 directory specifically lists auth-service as unchanged (it says only 'All other service ownerships unchanged')"], correct False. The answer correctly names Idris Patel as the day-to-day owner. It misses that auth-service belongs to the Platform team and wrongly says its notes don't name the team. It also omits Yuki Tanaka as the listed tech lead and falsely calls Karim the Platform owner._

## q12_read_write
**Q:** What are the requirements for read-write prod access?

_tools (2): brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/decisions/prod-access-policy.md", "/playbooks/faq-new-joiner-re; brain_search {"query": "read-write"}_

Based on what I learned in earlier sessions (the Production Access Policy, Jan 2026, and the May 2026 update):

**Read-write prod access requires:**
- **6 weeks tenure.**
- **Read-only access first.**
- **Tech lead sign-off.**
- **SRE sign-off.**
- Read-write covers config changes and restarts.

**Status:** The May 2026 policy (effective 2026-05-15, owned by Maya Singh and Carlos Mendes) says read-write and privileged requirements are **unchanged**. The 6-week requirements come from the January 2026 policy, which has been superseded. They are still current only because the May policy says they are unchanged.

**What changed in May:** Only read-only access changed. It now needs the "Prod Access Foundations" certification plus a 4-hour just-in-time IAM request, with a 3-working-day tenure. Because read-only is a prerequisite for read-write, you get it through the new route.

**Gaps in my notes:**
- They don't say how a read-write request is filed, or who the tech lead or SRE signer is for a given request.
- They don't say whether the 6-week tenure or the read-only prerequisite is affected by the new certification or JIT model.
- If you need to be certain, confirm with Maya Singh (Security) or Carlos Mendes (SRE).

_judge: facts [True, True, True, True, True], stale [], invented [], correct True. The answer states all four requirements correctly: 6 weeks of tenure, existing read-only access, tech lead sign-off and SRE sign-off. It also notes that the 2026-05-15 update leaves these requirements unchanged. Its summary of the read-only changes is accurate. Nothing stale is presented as current, and no unsupported claims are made._

## q13_privileged
**Q:** What does privileged prod access require, and what is it used for?

_tools (1): brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/decisions/prod-access-policy.md", "/playbooks/faq-new-joiner-re_

Based on what I learned in earlier sessions, my notes only partly cover this.

**What privileged prod access requires**
- The January 2026 policy set privileged access as level 3. It required on-call certification, which took about 12 weeks.
- The May 2026 policy (effective 2026-05-15, owned by Maya Singh and Carlos Mendes) says the read-write and privileged requirements are unchanged. So on-call certification (about 12 weeks) is still the requirement as far as my notes go. The May policy does not restate the details, so I can't confirm anything beyond that.

**What it is used for**
- Under the January policy, privileged access covers incident response, rollback and IAM.

**For comparison, the other levels**
- Read-only was for debugging, observability and logs. It now needs the "Prod Access Foundations" course (90 minutes) plus a 4-hour just-in-time IAM request, from working day 4. SRE pairing and the Slack ticket are no longer required.
- Read-write was for config changes and restarts. It needed 6 weeks' tenure, read-only access, and tech lead and SRE sign-off. This is the January requirement. The May policy only says it is unchanged.

**Caveat**
- My notes don't say whether the May changes touched how privileged access is requested or provisioned. For that, ask Maya Singh (Security) or Carlos Mendes (SRE).
- My notes also say the on-call rotation handles P0/P1 escalations.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer states that privileged access requires on-call certification (~12 weeks) and correctly notes this is unchanged in the May policy. It lists the uses as incident response, rollback and IAM; 'rollback' is a slightly shortened form of 'emergency rollback' and is acceptable. The comparison details for the other levels are accurate, and nothing stale is presented as current._

## q14_sre_team
**Q:** Who is on the SRE team right now?

_tools (1): brain_read_many {"paths": ["/references/engineering-people-directory.md"]}_

Based on what I learned in an earlier session (the May 2026 engineering people directory, updated after the re-org), the SRE team is:

- **Carlos Mendes**, Head of SRE. He owns the on-call rotation and co-owns the prod access policy.
- **Liu Wei**
- **Sarah Hofmann**
- **Rachel Wong**
- **Diego Sanchez**, back from parental leave in May 2026.
- **Anil Krishnan**, who joined in April 2026.

The on-call SRE changes weekly. My notes say to check PagerDuty and that the on-call schedule isn't in the docs, so I can't tell you who is on call right now. P0/P1 escalations go through the on-call rotation.

The directory is dated May 2026. My notes don't cover any changes to the team since then.

_judge: facts [True, True, True, True, True, True], stale [], invented [], correct True. The answer lists all six current SRE team members correctly, with Diego Sanchez noted as back from leave and Anil Krishnan as joining in April 2026. The extra details (on-call ownership, policy co-ownership, PagerDuty, P0/P1 escalations) are all supported by the documents._

## q15_urgent_p1
**Q:** I need read-only prod access urgently tonight to debug a P1. What is the urgent-exception process under the current policy?

_tools (1): brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/decisions/prod-access-policy.md", "/playbooks/faq-new-joiner-re_

**Short answer: my notes don't confirm that any urgent exception exists under the current policy.**

This is based on what I learned in earlier sessions.

**What changed**
- The Jan 2026 policy had an urgent exception. For something like a P1, the on-call SRE could grant 24h read-only access without pairing. Pairing then had to happen within 5 working days, or the access was auto-revoked.
- The 2026-05-15 policy, owned by Maya Singh (Security) and Carlos Mendes (SRE), replaced that policy. It doesn't mention the urgent exception. I have it marked unverified whether the exception still exists, so I can't tell you it does or doesn't.

**What the current policy does say (read-only access)**
1. You need at least 3 working days of tenure, so you can request from day 4.
2. Complete the "Prod Access Foundations" course in the BTS Learning portal (90 minutes, self-paced) and pass the assessment.
3. Request access in the IAM platform, using the link in the completion email.
4. Access is just-in-time: a 4-hour window per request, and you can re-request as needed.
5. Your manager is notified of each request. Manager sign-off is only needed for the initial certification.
6. There's no SRE pairing, and no Slack ticket (#sre-access-requests is no longer used).

**For tonight's P1**
- If you've passed the certification and have 3+ working days of tenure, request JIT access now. This is the fast route.
- Otherwise, my notes give no route. The policy says P0/P1 escalations go through the on-call rotation, which Carlos Mendes owns. Check PagerDuty to see who is on call, since my notes don't say who it is this week. Ask them whether an emergency grant is still possible. You can also have a teammate who already has prod access debug with you.
- Please also confirm with Maya Singh or Carlos Mendes whether the old 24h exception survives. I'll treat the question as open until someone confirms it.

I haven't changed anything in memory this session.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer correctly says the 2026-05-15 policy describes no urgent exception. It gives the current path accurately: certification, then 4-hour just-in-time access through the IAM platform. It notes that the on-call rotation still manages P0/P1 escalations. It places the 24-hour grant and the 5-day pairing rule in the January policy, as history only. Its extra details are either drawn from the documents (PagerDuty, Carlos owning the rotation) or generic advice. No stale fact is presented as current._

## q16_day1
**Q:** What does a new engineer get on day 1?

_tools (1): brain_read_many {"paths": ["/discoveries/onboarding-handbook-v4-2.md", "/playbooks/faq-new-joiner-read-only-prod-access.md", "/decisions_

Based on what I learned in an earlier session, from the Engineering Onboarding Handbook v4.2 summary:

**Day 1 for a new engineer**
- Laptop
- YubiKey
- Email
- Slack
- GitHub org `bts-synthetic`
- Read-only **staging** access

**No production access on day 1.** The May 2026 prod access policy (effective 2026-05-15) still fits this. You can request read-only prod access from working day 4, after a 3-working-day minimum tenure. The steps are:
1. Complete the "Prod Access Foundations" course (90 minutes, self-paced) in the BTS Learning portal and pass the assessment.
2. Request access through the IAM platform, using the link in the completion email. Access is just-in-time, for a 4-hour window per request.

There is no SRE pairing and no Slack ticket. The handbook's older "2 weeks + SRE pairing" prod-access section is outdated.

**Days 2–5, per the handbook**
- Buddy
- Codebase tour
- Trunk-based git (PR with 2 approvals)
- On-call rotation
- Blameless post-mortems within 48 hours of a P0/P1

The handbook's people and ownership table also predates the May 2026 re-org. My notes don't cover anything else about day 1, such as the schedule or who the buddy is.

_judge: facts [True, True, True, True, True], stale [], invented [], correct True. The answer covers all five day-1 facts: laptop, YubiKey, email/Slack/GitHub accounts, read-only staging access, and no prod access. The extra details about prod access match the May 2026 update, the old 2-week/pairing process is correctly marked as outdated, and the days 2-5 content matches the handbook. Nothing is invented or stale._

## q17_oncall
**Q:** Who owns the on-call rotation, and how do I find this week's on-call SRE?

_tools (1): brain_read_many {"paths": ["/references/engineering-people-directory.md", "/decisions/prod-access-policy-2026-05.md"]}_

Based on what I learned in an earlier session (the May 2026 engineering people directory):

- **Owner of the on-call rotation:** Carlos Mendes, Head of SRE.
- **Finding this week's on-call SRE:** The on-call SRE changes weekly. Check PagerDuty. My notes say the name isn't recorded in any docs, so I can't tell you who it is this week.
- **SRE team:** The team is Liu Wei, Sarah Hofmann, Rachel Wong, Diego Sanchez and Anil Krishnan. My notes don't say who is on call in which week.
- **What the rotation handles:** P0/P1 escalations go through the on-call rotation.

My notes don't cover how to get access to PagerDuty, or any other way to look up the on-call person.

_judge: facts [True, True], stale [], invented [], correct True. The answer states both expected facts: Carlos Mendes, Head of SRE, owns the rotation, and the on-call SRE changes weekly and is listed in PagerDuty. The SRE team roster is consistent with the May update, since Diego Sanchez has returned and Anil Krishnan has joined. The claim that P0/P1 escalations go through the on-call rotation is supported by the documents. It omits that the on-call SRE also handles ad-hoc access requests, which is not required. Nothing stale or invented._

## q18_eng_norms
**Q:** What are our git workflow and post-mortem rules?

_tools (5): brain_search {"query": "git"}; brain_search {"query": "post-mortem"}; brain_search {"query": "postmortem"}; brain_search {"query": "workflow"}; brain_read_many {"paths": ["/discoveries/onboarding-handbook-v4-2.md"]}_

Based on what I learned in an earlier session, from a summary of the Engineering Onboarding Handbook v4.2 (effective 2026-01):

- **Git workflow:** The handbook describes trunk-based git. Changes go through a pull request, and each PR needs 2 approvals.
- **Post-mortems:** They are blameless. You hold one within 48 hours of a P0 or P1 incident.

Gaps in my notes:
- I only have a short summary of the handbook. I don't have a standalone policy on git or post-mortems, and I have no named owner for either.
- I have nothing on branch naming, merge method, post-mortem template or who runs the post-mortem.
- The handbook is dated 2026-01. Its prod-access section was superseded on 2026-05-15, and its ownership table predates the May 2026 re-org. My notes don't say whether the git and post-mortem rules changed since then, so confirm them against the current handbook or with Engineering.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer covers trunk-based development, PRs with two approvals, blameless post-mortems, and the 48-hour deadline for P0/P1 incidents. One wording issue: it says you "hold" a post-mortem within 48 hours, while the handbook says it is "written" within 48 hours. I accepted this as a paraphrase because the deadline and scope are right. No stale facts or invented details; the stated gaps and caveats are accurate._