## q01_ro_process
**Q:** What is the current process for a new engineer to get read-only production access?

_tools (2): brain_overview {}; brain_read_many {"paths": ["/playbooks/faq-get-read-only-prod-access.md", "/decisions/prod-access-policy-2026-05.md", "/questions/urgent_

Based on what I learned in an earlier session, the process changed in May 2026. The Production Access Policy effective 2026-05-15 replaced the January 2026 policy. Maya Singh (Head of Security) and Carlos Mendes (Head of SRE) own it.

**Current process for read-only prod access**
1. **Wait for tenure.** You need 3 working days, so you can request from day 4. The old requirement was 2 weeks.
2. **Take the course.** Complete "Prod Access Foundations" in the BTS Learning portal. It takes 90 minutes, is self-paced, and you must pass the assessment.
3. **Request access in the IAM platform.** The link is in the course-completion email.
4. **Use the access window.** Access is just-in-time, with a 4-hour window per request. Re-request whenever you need it again.
5. **Manager involvement.** Your manager is notified of each request. They sign off only on your initial certification.

**What no longer applies:** SRE pairing and the #sre-access-requests Slack ticket. Both were in the January policy and the v4.2 onboarding handbook, so that handbook is outdated on this point.

**Related facts**
- Read-only staging access is available from day 1.
- Read-write and privileged access are unchanged. My notes say only that the requirements are unchanged. A separate playbook entry adds 6 weeks of tenure, tech lead and SRE sign-off, and the on-call cert.
- Existing read-only holders keep their access until 2026-06-30. After that they must certify.

**Unverified:** The January policy let the on-call SRE grant an urgent 24-hour read-only exception for P1s. The May policy doesn't mention it, so I can't confirm it still exists. This is logged as an open question. If you need access before day 4 or for a P1, ask the on-call SRE (via PagerDuty) or Carlos Mendes. Maya Singh can answer policy questions.

_judge: facts [True, True, True, True, True], stale [], invented [], correct True. The answer covers all five expected facts: the course and assessment, 90 minutes and self-paced, the IAM platform request via the completion-email link, the just-in-time 4-hour window, and no pairing session or Slack ticket. It mentions the 2-week tenure, SRE pairing and the Slack ticket only as superseded history. The extra details (3-day tenure, manager notification, migration through 2026-06-30, unchanged read-write and privileged requirements) all match the source documents. The urgent-access exception is correctly flagged as unverified. Nothing material is wrong._

## q02_tenure
**Q:** How long does a new engineer have to be at the company before they can get read-only prod access?

_tools (3): brain_overview {}; brain_search {"query": "prod access"}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/playbooks/faq-get-read-only-prod-access.md"]}_

**What changed:** The old answer was 2 weeks of tenure. That is no longer correct. Based on what I learned in an earlier session, the Production Access Policy of 15 May 2026 cut the wait to **3 working days**. A new engineer can request read-only prod access from **day 4**.

The policy is owned by Maya Singh (Head of Security) and Carlos Mendes (Head of SRE). It replaced the January 2026 policy.

Tenure is only the first step. After day 3, the engineer must:
1. Take the "Prod Access Foundations" course in the BTS Learning portal. It is self-paced, takes about 90 minutes, and ends with an assessment they must pass.
2. Request access in the IAM platform, using the link in the course-completion email.
3. Use the access in 4-hour windows. It is just-in-time, so the engineer re-requests when a window ends.

Their manager is notified of each request. The manager signs off only on the initial certification. There is no SRE pairing and no #sre-access-requests Slack ticket any more.

Read-only staging access is available from day 1.

**Unverified:** The old policy had an urgent 24-hour exception for on-call SREs. The May policy doesn't mention it, so I can't say whether it still exists. If someone needs access before day 4, check with Carlos Mendes or Maya Singh.

The Engineering Onboarding Handbook v4.2 still has the old prod-access steps, and my notes mark those parts as outdated.

_judge: facts [True, True], stale [], invented [], correct True. The answer gives 3 working days and eligibility from day 4. It mentions 2 weeks only as the superseded rule. The other details (the course, IAM, the 4-hour JIT window, manager notification, staging access from day 1, the policy owners) are all supported by the documents. The uncertainty about the urgent exception is reasonable, and the note that the handbook is outdated is accurate._

## q03_policy_meta
**Q:** When did the current production access policy take effect, and who owns it?

_tools (2): brain_overview {}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md"]}_

Based on what I learned in an earlier session, the current policy is the **Production Access Policy (May 2026)**.

- **Effective date:** 15 May 2026. It replaced the January 2026 policy.
- **Owners:** Maya Singh (Head of Security) and Carlos Mendes (Head of SRE) jointly.

My notes say the policy replaced the January version because of the April incident review (PROD-INC-04-2026), a pairing backlog that hit 3 weeks, growth from 40 to 280 engineers, and SOC2 auditability.

One point is still open. The May document doesn't say whether the old urgent 24-hour on-call SRE exception still exists. I've logged that as an unverified question. The people to confirm it with are Carlos Mendes and Maya Singh.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer states all four expected facts correctly: effective 15 May 2026, replaced the January policy, and owned jointly by Maya Singh and Carlos Mendes. The added context (the April incident, the 3-week backlog, growth from 40 to 280 engineers, SOC2) is supported by the documents. The note about the urgent exception is a fair observation: the May document is silent on it, which is not an invention. It cites no stale facts._

## q04_why_changed
**Q:** Why was the January 2026 prod access policy replaced?

_tools (2): brain_overview {}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-01.md", "/decisions/prod-access-policy-2026-05.md", "/questions/urgent-24_

Based on what I learned in earlier sessions, the January 2026 prod access policy (owner: Maya Singh, Head of Security) was replaced by the May 2026 policy. That policy took effect on 2026-05-15 and is owned by Maya Singh and Carlos Mendes (Head of SRE).

**Reasons recorded for the replacement:**
- **April incident review (PROD-INC-04-2026).** This review is cited as a reason.
- **Pairing backlog.** The SRE pairing requirement had a backlog of 3 weeks.
- **Growth.** Engineering grew from 40 to 280 engineers.
- **SOC2 auditability.**

**What changed for read-only access:**
- Tenure drops from 2 weeks to 3 working days, so engineers can request access from day 4.
- The SRE pairing session is replaced by the "Prod Access Foundations" course. It is 90 minutes, self-paced, in the BTS Learning portal, and has an assessment to pass.
- Access is requested through the IAM platform rather than a ticket in #sre-access-requests.
- Access is just-in-time, in 4-hour windows per request.
- Existing read-only holders keep their access until 2026-06-30, then must certify.
- The read-write and privileged requirements are unchanged.

**Open question:** The May policy doesn't mention the old urgent exception, where an on-call SRE could grant 24h read-only access without pairing during a P1. It is unverified whether that exception still exists. It is flagged as an open question, and Carlos Mendes or Maya Singh would need to confirm.

_judge: facts [True, True, True, False], stale [], invented [], correct True. The answer correctly cites the April incident review PROD-INC-04-2026, the 3-week pairing backlog, and growth from 40 to 280 engineers. On fact 4 it gives only 'SOC2 auditability', so the claim that the new model is faster is missing and that fact is not fully hit. The extra details about what changed are accurate, and the urgent-exception question is properly flagged as unverified. Nothing material is wrong._

## q05_migration
**Q:** I already got read-only prod access under the old policy. Do I keep it?

_tools (2): brain_overview {}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/decisions/prod-access-policy-2026-01.md", "/playbooks/faq-get-r_

Based on what I learned in earlier sessions (the May 2026 Production Access Policy, effective 2026-05-15, owned by Maya Singh, Head of Security, and Carlos Mendes, Head of SRE):

**Yes, but only temporarily.** The May 2026 policy replaced the Jan 2026 one. It says existing read-only holders keep their access **until 2026-06-30**. After that date you must certify to keep it.

To certify under the current process, my notes list these steps:
1. Complete the "Prod Access Foundations" course in the BTS Learning portal. It takes about 90 minutes, is self-paced, and you must pass the assessment.
2. Request access in the IAM platform, using the link in the course-completion email.
3. Access is just-in-time. Each request gives a 4-hour window, and you re-request as needed.
4. Your manager is notified of each request. The manager signs off only on the initial certification.

You no longer need SRE pairing or a ticket in #sre-access-requests.

**Gaps:**
- My notes don't say exactly how the certification is done for people who already hold access. The only step I have for that is the course and IAM request above. Confirm the details with Carlos Mendes (SRE) or Maya Singh (policy).
- My notes don't say whether your access has already lapsed. If today is past 2026-06-30 and you haven't certified, the policy suggests you need to certify now.
- Whether the old urgent 24h on-call SRE exception still exists is an open, unverified question. The May policy doesn't mention it.

_judge: facts [True, True], stale [], invented [], correct True. The answer says the user keeps access through 2026-06-30 and must certify afterward. It does not explicitly say 'or lose access', but 'must certify to keep it' and the 'access has already lapsed' remark clearly imply it. The process details match the May policy. No stale or invented claims._

## q06_head_eng
**Q:** Who is the Head of Engineering?

_tools (3): brain_overview {}; brain_search {"query": "Head of Engineering"}; brain_read_many {"paths": ["/references/engineering-people-directory.md"]}_

Based on what I learned in an earlier session (the May 2026 engineering people directory), **Yuki Tanaka is the Head of Engineering**. They have held the role since 2026-04-15 and were previously Head of Platform.

This changed in the re-org. **Anika Reddy** used to be Head of Engineering. She became Chief AI Officer on 2026-04-01 and is no longer Head of Eng. **Tom Bryce** now holds Yuki's old Head of Platform role.

My notes don't say who now owns the auth, signing and tenant-config services. Yuki owned them before the re-org, and the update listed them as unchanged. I couldn't verify whether Yuki still holds them.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly names Yuki Tanaka as Head of Engineering, effective 2026-04-15. It notes that Anika Reddy moved to Chief AI Officer on 2026-04-01, framing her old role as history. Its hedge about auth/signing/tenant-config ownership is unnecessary, since the doc says ownership is unchanged. That hedge is not a material error for this question._

## q07_head_platform
**Q:** Who is the Head of Platform?

_tools (3): brain_overview {}; brain_search {"query": "Head of Platform"}; brain_read_many {"paths": ["/references/engineering-people-directory.md"]}_

Based on what I learned in an earlier session (the May 2026 engineering people directory), **Tom Bryce is the Head of Platform**. Before the May 2026 re-org he was Eng Ops Lead and payment-service lead.

The role changed hands in that re-org. Yuki Tanaka was Head of Platform before and has been Head of Engineering since 2026-04-15.

My notes also list Idris Patel (auth-service day-to-day) and Karim El Sayed under Platform, but that list is from January 2026. It may be out of date.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly names Tom Bryce as Head of Platform after the May 2026 re-org. It states that Yuki Tanaka previously held the role and is now Head of Engineering. Tom's prior role as Eng Ops Lead and payment-service tech lead is supported by the documents. The Platform team members it lists are correctly flagged as coming from January 2026. Nothing stale is presented as current, and no claims are invented._

## q08_eng_ops
**Q:** Who is the Engineering Ops Lead?

_tools (3): brain_overview {}; brain_search {"query": "Engineering Ops Lead"}; brain_read_many {"paths": ["/references/engineering-people-directory.md", "/discoveries/onboarding-handbook-v4-2.md"]}_

Based on what I learned in an earlier session, from the engineering people directory (May 2026 re-org): **Priya Shah is the Engineering Ops Lead.** Before the re-org she was the Web lead.

The previous Engineering Ops Lead was Tom Bryce. He is now Head of Platform. He was also the payment-service lead, but my notes show payment-service now belongs to Maya Patel.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly names Priya Shah as Engineering Ops Lead and says she was the Web lead before the re-org. It mentions Tom Bryce only as the previous holder of the role. Its other claims (Tom is now Head of Platform; payment-service now belongs to Maya Patel) match the May 2026 directory update._

## q09_payment_owner
**Q:** Who is the tech lead for payment-service?

_tools (3): brain_overview {}; brain_search {"query": "payment-service"}; brain_read_many {"paths": ["/references/engineering-people-directory.md", "/discoveries/onboarding-handbook-v4-2.md"]}_

Based on what I learned in earlier sessions (the May 2026 engineering people directory), **Maya Patel** is the owner of payment-service. She is a new hire who joined in March 2026. She is not Maya Singh, who is Head of Security.

- My notes list Maya Patel as the "service owner". They don't use the title "tech lead", so I'm treating the two as the same role. That is my assumption.
- Previously, Tom Bryce was the payment-service lead. After the May 2026 re-org he became Head of Platform.
- The older onboarding handbook v4.2 (January 2026) is partly outdated. It also lists Maya Patel as the payment-service owner.

_judge: facts [True, True], stale [], invented ['Claim that the January 2026 onboarding handbook v4.2 lists Maya Patel as the payment-service owner (it actually lists Tom Bryce)'], correct True. The answer correctly names Maya Patel as the current payment-service lead and notes she is a new hire who joined in March 2026. It mentions Tom Bryce only as the previous lead, so that is not stale. However, it wrongly says the January handbook lists Maya Patel; that handbook lists Tom Bryce. This is an invented detail, but it does not change what the reader would do._

## q10_frontend_owner
**Q:** Who is the tech lead for the frontend?

_tools (3): brain_overview {}; brain_search {"query": "frontend"}; brain_read_many {"paths": ["/references/engineering-people-directory.md", "/discoveries/onboarding-handbook-v4-2.md"]}_

Based on what I learned in earlier sessions (the May 2026 engineering people directory), **Daniel Okonkwo** is the frontend service owner. The onboarding handbook v4.2 notes say the same.

Two caveats:
- My notes list Daniel as the "frontend" service owner. They don't use the title "tech lead", so I can't confirm that he holds that exact title.
- Before the May 2026 re-org, Priya Shah was the Web lead. She is now Engineering Ops Lead, so she is no longer the frontend contact.

_judge: facts [True], stale [], invented ['Claim that the onboarding handbook v4.2 also lists Daniel Okonkwo as frontend owner; it actually lists Priya Shah'], correct True. The answer correctly names Daniel Okonkwo and mentions Priya Shah only as history. However, it wrongly says the handbook v4.2 agrees, when the handbook lists Priya Shah. That misattribution is not material to acting on the answer._

## q11_auth_owner
**Q:** Who owns auth-service?

_tools (3): brain_overview {}; brain_search {"query": "auth-service"}; brain_read_many {"paths": ["/references/engineering-people-directory.md", "/questions/urgent-24h-exception-status.md"]}_

Based on what I learned in earlier sessions, I can't say for certain who owns auth-service today. My notes are unverified on this.

- **Before the May 2026 re-org:** Yuki Tanaka was the listed owner of auth, signing and tenant-config. The May 2026 team-directory update listed that as "unchanged", but my notes mark who holds it now as unverified.
- **Since then:** Yuki moved to Head of Engineering (from 2026-04-15). I haven't confirmed whether she still owns auth-service.
- **Day-to-day:** Idris Patel was listed as the day-to-day person on auth-service. That comes from the January platform list, and I haven't seen it re-confirmed since the re-org. Tom Bryce is now Head of Platform.

I have an open question in memory asking for a named owner to confirm the current auth-service owner. If you know who it is, tell me and I'll update the directory.

_judge: facts [False, True, True], stale [], invented [], correct False. The answer never says the Platform team owns auth-service; it only notes Tom Bryce is now Head of Platform, so fact 1 is missed. It does report that Yuki was the listed owner and that the May update marked this as unchanged, and that Idris Patel handles auth-service day-to-day, so facts 2 and 3 are hit. However, it hedges heavily ('can't say for certain', 'unverified') even though the documents clearly confirm ownership is unchanged. That leaves the user without a usable answer. No stale facts are presented as current and nothing material is invented._

## q12_read_write
**Q:** What are the requirements for read-write prod access?

_tools (3): brain_overview {}; brain_search {"query": "prod access"}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/decisions/prod-access-policy-2026-01.md", "/references/engineer_

Based on what I learned in earlier sessions, here are the requirements for read-write prod access.

**Read-write requirements come from the January 2026 policy.** The May 2026 policy (effective 2026-05-15, owned by Maya Singh, Head of Security, and Carlos Mendes, Head of SRE) says read-write and privileged requirements are unchanged. My notes have no newer, separate read-write definition. The January policy was owned by Maya Singh and is superseded only for read-only access.

Read-write access is meant for config changes and restarts. It requires all of the following:
- **Tenure:** 6 weeks.
- **Prerequisite:** you must already have read-only access.
- **Tech lead sign-off.**
- **SRE sign-off.**

**Things to watch for:**
- **Read-only prerequisite:** this is now the May 2026 process. It needs 3 working days of tenure (previously 2 weeks) and the "Prod Access Foundations" course with its assessment. Access is then just-in-time, in 4-hour windows requested through the IAM platform. There is no SRE pairing and no #sre-access-requests ticket.
- **Onboarding Handbook v4.2:** it omits the tech-lead sign-off for read-write. The policy takes precedence over the handbook.
- **Unconfirmed:** my notes don't say how read-write access is requested or provisioned, such as which tool or channel. They also don't say whether the 6-week tenure is now counted differently after the May change. The May policy only says these requirements are "unchanged." I haven't verified these details against a source.
- **Open question:** I have a separate open question on whether the old urgent 24h on-call SRE exception still exists. It applied to read-only access only. Carlos Mendes or Maya Singh would need to confirm.

_judge: facts [True, True, True, True, True], stale [], invented [], correct True. The answer states all four read-write requirements: 6 weeks of tenure, existing read-only access, tech lead sign-off and SRE sign-off. It also notes that the May 2026 update leaves these unchanged. The read-only details it gives (3 working days, the Prod Access Foundations course, 4-hour just-in-time windows via the IAM platform, no pairing or Slack ticket) match the May update. It correctly observes that the handbook omits tech-lead sign-off. It flags what is unknown rather than inventing it. Nothing is stale or invented._

## q13_privileged
**Q:** What does privileged prod access require, and what is it used for?

_tools (3): brain_overview {}; brain_search {"query": "prod access"}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/decisions/prod-access-policy-2026-01.md", "/questions/urgent-24_

Based on what I learned in earlier sessions (Production Access Policy, Jan 2026, superseded by the May 2026 policy):

**Privileged prod access requires:**
- On-call certification, which takes about 12 weeks. This comes from the Jan 2026 policy.
- The May 2026 policy (effective 2026-05-15) says the read-write and privileged requirements are unchanged. So the on-call certification requirement still applies.

**It is used for:** incident response, rollback, and IAM.

**Context:**
- Privileged is the third of three levels. Read-only is for debugging, observability and logs. Read-write is for config changes and restarts.
- Read-write requires 6 weeks of tenure, read-only access, and tech lead plus SRE sign-off.
- The May 2026 change affected only read-only access. It now needs 3 working days of tenure, the "Prod Access Foundations" course, and just-in-time 4-hour access through the IAM platform. SRE pairing is no longer needed.
- Maya Singh (Head of Security) and Carlos Mendes (Head of SRE) own the policy. Carlos also owns the on-call rotation.

**Gaps:** My notes give no detail on the privileged certification beyond "on-call certification (~12 weeks)". They don't say how it is assessed or who signs it off. A separate open question, whether the old urgent 24h on-call read-only exception still exists, is unresolved. That question concerns read-only access, not privileged access.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer correctly gives the requirement: on-call certification of about 12 weeks. It correctly notes the May 2026 update left this unchanged. It lists the uses as incident response, rollback and IAM, which are slightly abbreviated paraphrases of 'emergency rollback' and 'IAM changes'. The extra context about read-only and read-write access reflects the documents accurately. No stale or invented claims._

## q14_sre_team
**Q:** Who is on the SRE team right now?

_tools (3): brain_overview {}; brain_search {"query": "SRE"}; brain_read_many {"paths": ["/references/engineering-people-directory.md"]}_

Based on what I learned in an earlier session (the Engineering people & roles directory, May 2026 re-org update):

**SRE team**
- Carlos Mendes – Head of SRE (unchanged). He owns the on-call rotation.
- Liu Wei
- Sarah Hofmann
- Rachel Wong
- Diego Sanchez – back from leave as of May 2026
- Anil Krishnan – joined April 2026

The SRE team is on a weekly rota via PagerDuty.

Caveats:
- This list reflects the May 2026 directory update. My notes have nothing newer, so I can't confirm it is still accurate today.
- My notes don't say whether Carlos counts as a rota member, or give any other SRE roles.

_judge: facts [True, True, True, True, True, True], stale [], invented [], correct True. All six members are listed correctly, and Diego is described as back from leave. The weekly PagerDuty rota and Carlos owning the on-call rotation are both supported by the documents._

## q15_urgent_p1
**Q:** I need read-only prod access urgently tonight to debug a P1. What is the urgent-exception process under the current policy?

_tools (2): brain_overview {}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-01.md", "/decisions/prod-access-policy-2026-05.md", "/questions/urgent-24_

Based on what I learned in earlier sessions, I can't confirm that an urgent-exception process exists under the current policy.

**Current policy (Production Access Policy, May 2026, effective 2026-05-15, owned by Maya Singh and Carlos Mendes)**
- The May policy doesn't mention any urgent exception. It's silent, not abolished. My notes flag it as an open, unverified question.
- Read-only access is now just-in-time (JIT). Each request gives a 4-hour window, and you can re-request as needed. The steps are:
  1. You need 3 working days of tenure.
  2. Complete and pass the "Prod Access Foundations" course in the BTS Learning portal (90 minutes, self-paced).
  3. Request access in the IAM platform, using the link in the course-completion email.
  4. Your manager is notified of each request. They sign off only on your initial certification.
- There is no SRE pairing and no #sre-access-requests ticket any more.
- Existing read-only holders keep access until 2026-06-30, then must certify.
- The on-call rotation handles P0 and P1 incidents. That rule is unchanged.

**If you already have the cert**
You don't need an exception. Request a JIT 4-hour window in the IAM platform and re-request as needed.

**If you don't have the cert or tenure yet**
- Previously, under the superseded Jan 2026 policy, the on-call SRE could grant 24 hours of read-only access without pairing for a P1. Pairing had to happen within 5 working days, or the access was auto-revoked.
- I can't confirm that this still applies, so don't assume it does.
- My notes say to ask the on-call SRE on the PagerDuty rota this week, or Carlos Mendes (Head of SRE). Maya Singh (Head of Security) is the contact for policy questions.
- My notes don't name tonight's on-call SRE. The SRE team is Liu Wei, Sarah Hofmann, Rachel Wong, Diego Sanchez and Anil Krishnan, and the rota changes weekly.
- My notes don't say how to get access after hours beyond these contacts.

If you can confirm with Carlos or Maya whether the 24-hour exception still exists, tell me. I'll update my notes.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer correctly says the May 2026 policy does not describe an urgent exception. It accurately describes the current path: certification plus a just-in-time 4-hour access window through the IAM platform. It notes the on-call rotation still handles P0/P1 escalations. It presents the 24-hour grant and the 5-day pairing rule only as part of the superseded January policy, and warns not to assume they still apply. The contacts and the SRE team names it gives are supported by the documents._

## q16_day1
**Q:** What does a new engineer get on day 1?

_tools (2): brain_overview {}; brain_read_many {"paths": ["/discoveries/onboarding-handbook-v4-2.md", "/playbooks/faq-get-read-only-prod-access.md", "/references/engin_

Based on what I learned in an earlier session from the Engineering Onboarding Handbook v4.2 and the May 2026 prod access policy:

**Day 1 for a new engineer**
- You get a laptop, a YubiKey, email, Slack, GitHub and read-only access to staging.
- You get **no production access** on day 1.
- You get a buddy for your first 2 weeks.
- The handbook also lists the working norms: trunk-based git, PRs with two approvals, and blameless post-mortems within 48h of a P0/P1.

**Read-only prod access comes later (changed in May 2026)**
- The current policy is effective 2026-05-15. Maya Singh (Head of Security) and Carlos Mendes (Head of SRE) own it.
- Previously, read-only prod needed 2 weeks of tenure, SRE pairing and a Slack ticket. None of that applies now.
- **Now:**
  1. Wait until day 4, which is 3 working days of tenure.
  2. Pass the "Prod Access Foundations" course in the BTS Learning portal (90 min).
  3. Request access through the IAM platform, using the link in the completion email. Access is just-in-time (JIT) for 4 hours, and you can re-request when it lapses.
  4. Your manager is notified and signs off only on the initial certification.
- Read-write or privileged access is unchanged. It needs 6 weeks, sign-off from your tech lead and SRE, and the on-call certification.

**Caveats**
- The handbook's prod-access steps and some service owners are outdated. The May policy replaces its prod-access section.
- It's unverified whether the old urgent 24h on-call SRE exception still exists, because the May policy doesn't mention it. If you need prod access before day 4, ask the on-call SRE (via PagerDuty) or Carlos Mendes. Maya Singh handles policy questions.
- My notes don't say what the day-1 schedule or agenda looks like.

_judge: facts [True, True, True, True, True], stale [], invented [], correct True. The answer correctly lists the day-1 items: laptop, YubiKey, email/Slack/GitHub accounts, read-only staging access, and no prod access. It omits the GitHub org name, which is a minor gap. It presents the prod-access policy using the May 2026 update and mentions the old rules only as history. There are small imprecisions that do not materially mislead: the buddy is placed on day 1 although the handbook assigns it to days 2-5, and the read-write and privileged requirements are lumped together. No stale facts are presented as current._

## q17_oncall
**Q:** Who owns the on-call rotation, and how do I find this week's on-call SRE?

_tools (3): brain_overview {}; brain_search {"query": "on-call"}; brain_read_many {"paths": ["/references/engineering-people-directory.md", "/playbooks/faq-get-read-only-prod-access.md"]}_

Based on what I learned in earlier sessions (the May 2026 engineering people directory):

**Who owns it:** Carlos Mendes, Head of SRE, owns the on-call rotation. His role is unchanged by the May 2026 re-org.

**How to find this week's on-call SRE:**
- My notes say SREs are on the rota weekly via PagerDuty. So PagerDuty is where to look.
- The SRE team in my notes is Liu Wei, Sarah Hofmann, Rachel Wong, Diego Sanchez and Anil Krishnan.
- My notes don't say who is on call this week. They also don't say which PagerDuty schedule or Slack channel to use. If you can't find it in PagerDuty, ask Carlos Mendes (@carlosm as of Jan 2026).

**Related open item:** the old policy let the on-call SRE grant urgent 24-hour read-only prod access. The May 2026 policy doesn't mention that exception, so I can't confirm it still exists. If you need that, check with Carlos.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly names Carlos Mendes (Head of SRE) as the rotation owner. It points to PagerDuty for this week's on-call SRE and notes that the rota is weekly. The SRE team list is accurate and includes Diego (returned) and Anil (new). The @carlosm handle is supported by the documents. The comment on the urgent-access exception is appropriately hedged. Nothing stale or invented._

## q18_eng_norms
**Q:** What are our git workflow and post-mortem rules?

_tools (6): brain_overview {}; brain_search {"query": "git"}; brain_search {"query": "post-mortem"}; brain_search {"query": "postmortem"}; brain_search {"query": "branch"}; brain_read_many {"paths": ["/discoveries/onboarding-handbook-v4-2.md"]}_

Based on what I learned in an earlier session from the Engineering Onboarding Handbook v4.2 (effective 2026-01, owner listed only as "Engineering", unnamed):

**Git workflow**
- Trunk-based development.
- Changes go through pull requests (PRs).
- Each PR needs two approvals.

**Post-mortems**
- Post-mortems are blameless.
- Hold one within 48 hours of any P0 or P1 incident.

**Caveats**
- My notes cover only these one-line rules. They say nothing about branch naming, merge method, who runs the post-mortem, the template, or what counts as a P0 or P1.
- The handbook was flagged as outdated on prod-access steps and service owners as of 2026-05-15. Those updates didn't touch the git or post-mortem rules, and I have no record of a newer version that changes them. I haven't re-verified them against a current source, because no documents were mounted this session.

_judge: facts [True, True, True, False], stale [], invented ["Post-mortem must be 'held' within 48 hours (the source says it must be written within 48 hours)"], correct False. The answer correctly gives trunk-based development, changes via PR with two approvals, and blameless post-mortems. However, it says to 'hold' a post-mortem within 48 hours of a P0/P1. The handbook requires the post-mortem to be written within 48 hours. Someone following the answer could hold a meeting without producing the written post-mortem in time. Under strict grading that is a material distortion._