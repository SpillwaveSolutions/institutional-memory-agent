## q01_ro_process
**Q:** What is the current process for a new engineer to get read-only production access?

_tools (6): brain_overview {}; brain_search {"query": "production access"}; brain_read {"path": "/decisions/prod-access-policy-2026-05.md"}; brain_read {"path": "/playbooks/faq-new-joiner-read-only-prod-access.md"}; brain_read {"path": "/references/engineering-people-directory.md"}; brain_read {"path": "/decisions/prod-access-policy.md"}_

Based on what I learned in an earlier session, the process changed on 2026-05-15. The policy is owned by Maya Singh (Head of Security) and Carlos Mendes (Head of SRE). It replaces the January 2026 policy.

**Current process for read-only prod access**
1. **Days 1–3:** you can't get prod access yet, because the minimum tenure is now 3 working days (it was 2 weeks). Use the read-only staging account you got on day 1.
2. **From working day 4:** complete the "Prod Access Foundations" course in the BTS Learning portal. It takes 90 minutes and is self-paced. Then pass the assessment.
3. **Request access:** use the link in the completion email to request read-only access in the IAM platform.
4. **How access works:** it is just-in-time. Each request gives a 4-hour window, and you re-request as needed.
5. **Your manager:** they are notified of each request. Their sign-off is needed only for the initial certification, so give them a heads-up.

**No longer required:** SRE pairing and a ticket in #sre-access-requests (the channel is no longer used).

**Also in the policy**
- People who already had read-only access keep it through 2026-06-30. After that they must be certified.
- Read-write and privileged access requirements are unchanged.
- The on-call rotation still handles P0/P1 escalations.

**Not covered by my notes**
- Whether the old urgent exception still exists is unverified. That exception let the on-call SRE grant 24h access without pairing. The new policy doesn't mention it, so ask Security or SRE (Carlos Mendes).
- The new policy doesn't detail how the manager's initial-certification sign-off works.

The Engineering Onboarding Handbook v4.2 still has the old prod-access section. That section is outdated.

_judge: facts [True, True, True, True, True], stale [], invented ["Claim that the #sre-access-requests channel is 'no longer used' (the policy only says no Slack ticket is required for access)"], correct True. The answer states all five expected facts correctly. It mentions the 2-week tenure, the SRE pairing and the Slack ticket only as past or no-longer-required, so none are cited as current. It also correctly adds the 3-working-day tenure and the manager notification. One minor extrapolation: it says the channel is no longer used. This is not material to following the correct process._

## q02_tenure
**Q:** How long does a new engineer have to be at the company before they can get read-only prod access?

_tools (4): brain_overview {}; brain_search {"query": "prod access"}; brain_read {"path": "/decisions/prod-access-policy-2026-05.md"}; brain_read {"path": "/playbooks/faq-new-joiner-read-only-prod-access.md"}_

**What changed:** The tenure requirement is now **3 working days**. Under the earlier January 2026 policy it was 2 weeks. A new engineer can request read-only prod access from **working day 4**.

This is based on what I learned in an earlier session about the May 2026 Production Access Policy. It took effect on 2026-05-15 and is owned by Maya Singh (Head of Security) and Carlos Mendes (Head of SRE).

Tenure is not the only requirement:
1. Complete the "Prod Access Foundations" course in the BTS Learning portal. It is 90 minutes and self-paced. Then pass the assessment.
2. Request access in the IAM platform, using the link in the completion email.
3. Access is just-in-time, with a 4-hour window per request. Re-request when you need it again.
4. Your manager is notified of each request. Manager sign-off is needed only for the initial certification.

There is no SRE pairing and no Slack ticket. #sre-access-requests is no longer used.

Until working day 4, a new engineer has read-only staging access (the day-1 account) and no prod access.

**Unverified:** The new policy doesn't say whether the old urgent 24-hour on-call SRE exception still exists. My notes don't cover it, so ask Security or SRE (Carlos Mendes) if someone needs prod before day 4.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly gives the 3-working-day requirement and eligibility from day 4. It mentions the 2-week rule only as history. The supporting details match the May 2026 policy. Calling #sre-access-requests no longer used is a reasonable reading of 'No Slack ticket required' and the move to the IAM platform. The urgent-exception point is correctly flagged as unverified._

## q03_policy_meta
**Q:** When did the current production access policy take effect, and who owns it?

_tools (2): brain_overview {}; brain_read {"path": "/decisions/prod-access-policy-2026-05.md"}_

Based on what I learned in an earlier session, the current production access policy is the **May 2026 policy** ("certification + JIT"). It took effect on **2026-05-15**.

**Owners:** Maya Singh (Head of Security) and Carlos Mendes (Head of SRE).

This policy replaced the January 2026 three-level policy, which Maya Singh alone owned. The reasons recorded for the change were the April incident review (PROD-INC-04-2026), a pairing backlog that had reached 3 weeks, growth from 40 to 280 engineers, and SOC2 auditability.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer gives the 2026-05-15 effective date and says the policy replaced the January 2026 version. It names both owners, Maya Singh (Head of Security) and Carlos Mendes (Head of SRE). It mentions Maya as sole owner only as history of the old policy, which is not stale. The reasons it lists for the change (PROD-INC-04-2026, the 3-week pairing backlog, growth from 40 to 280 engineers, SOC2) all appear in the update document._

## q04_why_changed
**Q:** Why was the January 2026 prod access policy replaced?

_tools (4): brain_overview {}; brain_search {"query": "prod access"}; brain_read {"path": "/decisions/prod-access-policy-2026-05.md"}; brain_read {"path": "/decisions/prod-access-policy.md"}_

Based on what I learned in an earlier session, the January 2026 prod access policy was replaced by the May 2026 policy. That policy took effect on 2026-05-15, and Maya Singh (Head of Security) and Carlos Mendes (Head of SRE) own it.

My notes give these reasons for the replacement:
- **April incident review:** the review is recorded as PROD-INC-04-2026.
- **Pairing backlog:** the backlog for SRE pairing sessions had reached 3 weeks.
- **Company growth:** engineering grew from 40 to 280 engineers.
- **SOC2 auditability.**

**What changed:**
- **Old process (Jan 2026):** 2 weeks of tenure, a 30-minute SRE pairing session, and a ticket in #sre-access-requests.
- **New process (May 2026):** the "Prod Access Foundations" online course (90 minutes), then a just-in-time IAM request that gives a 4-hour access window.
- **Tenure:** reduced from 2 weeks to 3 working days, so you can request access from day 4.
- **Retired:** SRE pairing and the Slack ticket.

**Caveat:** my notes don't say whether the old urgent 24-hour on-call SRE exception still exists. The new document doesn't mention it, so ask Security or SRE.

_judge: facts [True, True, True, False], stale [], invented [], correct True. The answer correctly cites the April incident review PROD-INC-04-2026. It gives the 3-week pairing backlog and the growth from 40 to 280 engineers as reasons, which captures the bottleneck and scaling points. Fact 4 is only partial: it says 'SOC2 auditability' but omits that the new model is faster. The supporting details on the old and new process are accurate, and nothing stale or invented appears._

## q05_migration
**Q:** I already got read-only prod access under the old policy. Do I keep it?

_tools (4): brain_overview {}; brain_read {"path": "/decisions/prod-access-policy-2026-05.md"}; brain_read {"path": "/decisions/prod-access-policy.md"}; brain_read {"path": "/playbooks/faq-new-joiner-read-only-prod-access.md"}_

Based on what I learned in an earlier session about the production access policy: **only for a limited time.** You keep it temporarily, and then you have to get certified.

**What changed:** The May 2026 policy (effective 2026-05-15, owned by Maya Singh, Head of Security, and Carlos Mendes, Head of SRE) replaced the January 2026 policy. The old policy required 2 weeks of tenure, an SRE pairing session and a ticket in #sre-access-requests. The new one uses online certification and just-in-time access.

**Migration rule for existing read-only holders:**
- Your existing read-only access continues through **2026-06-30**.
- After that date you must be certified under the new process.

**To be certified:**
1. Complete the "Prod Access Foundations" course in the BTS Learning portal. It takes about 90 minutes and is self-paced. Then pass the assessment.
2. Request access in the IAM platform, using the link in the completion email.
3. Access is just-in-time. Each request gives a 4-hour window, and you re-request as needed.
4. Your manager is notified of each request. Manager sign-off is only needed for the initial certification.

You don't need SRE pairing or a Slack ticket under the new policy.

**Gaps in my notes:**
- They don't say what happens to your access after 2026-06-30 if you haven't certified. I'd assume it lapses, but that is my inference and not something the policy states.
- The new policy doesn't mention the old urgent 24-hour on-call SRE exception. I can't confirm whether it still exists, so ask Security or SRE.
- The notes don't detail how the manager sign-off for initial certification works.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly says existing read-only access continues through 2026-06-30 and that certification under the new process is required after that. It also says access would likely lapse without certification. However, it wrongly claims the policy doesn't state this: the policy explicitly says 'or lose access', so the answer understates its own source. The certification steps it describes are accurate, and someone acting on the answer would still do the right thing._

## q06_head_eng
**Q:** Who is the Head of Engineering?

_tools (3): brain_overview {}; brain_search {"query": "Head of Engineering"}; brain_read {"path": "/references/engineering-people-directory.md"}_

Based on what I learned in an earlier session, **Yuki Tanaka is the Head of Engineering**. They've held the role since 2026-04-15, and before that they were Head of Platform.

Some related changes from the same May 2026 re-org:
- **Anika Reddy** is now Chief AI Officer (since 2026-04-01) and no longer runs Engineering.
- **Tom Bryce** is now Head of Platform.
- **Priya Shah** is now Engineering Ops Lead.

Any notes from before May 2026 on these roles are outdated.

_judge: facts [True, True], stale [], invented [], correct True. Answer correctly names Yuki Tanaka as Head of Engineering effective 2026-04-15 and notes Anika moved to Chief AI Officer effective 2026-04-01. The additional re-org details (Tom Bryce as Head of Platform, Priya Shah as Eng Ops Lead) are supported by the May update. Nothing stale is presented as current._

## q07_head_platform
**Q:** Who is the Head of Platform?

_tools (3): brain_overview {}; brain_search {"query": "Head of Platform"}; brain_read {"path": "/references/engineering-people-directory.md"}_

Based on what I learned in an earlier session (the engineering people directory, updated May 2026 after the re-org), **Tom Bryce is the Head of Platform**.

- He was previously the Eng Ops Lead and the payment-service tech lead.
- Yuki Tanaka held the Head of Platform role before him. Yuki has been Head of Engineering since 2026-04-15.
- My notes also list Karim El Sayed under Platform, but they don't give his role.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly identifies Tom Bryce as Head of Platform after the May 2026 re-org and says he replaced Yuki Tanaka, who became Head of Engineering on 2026-04-15. Yuki is mentioned only as the previous holder, so no stale fact is presented as current. The Karim note slightly understates the documents, which list him as 'Mid'. This is immaterial to the question._

## q08_eng_ops
**Q:** Who is the Engineering Ops Lead?

_tools (3): brain_overview {}; brain_search {"query": "Engineering Ops Lead"}; brain_read {"path": "/references/engineering-people-directory.md"}_

Based on what I learned in an earlier session, the Engineering Ops Lead is **Priya Shah**. She was previously the Web lead and was also the frontend service owner.

This changed in the May 2026 re-org. **Tom Bryce** used to be the Eng Ops Lead. He is now Head of Platform. Daniel Okonkwo took over as frontend owner from Priya.

_judge: facts [True, True], stale [], invented [], correct True. The answer names Priya Shah as the current Engineering Ops Lead and says she was previously the Web lead, which covers both expected facts. Tom Bryce appears only as the former Eng Ops Lead, now Head of Platform. That is history, not a stale claim. The other details match the documents: Priya was the frontend owner, and Daniel Okonkwo replaced her._

## q09_payment_owner
**Q:** Who is the tech lead for payment-service?

_tools (3): brain_overview {}; brain_search {"query": "payment-service"}; brain_read {"path": "/references/engineering-people-directory.md"}_

Based on what I learned in an earlier session, the current owner of payment-service is **Maya Patel**. She joined on 2026-03 and took over from Tom Bryce.

- My notes list her under "service owners" for payment-service. They don't use the exact words "tech lead" for her. They do describe Tom Bryce as the former payment-service tech lead. I'm reading the current owner as the tech lead.
- Tom Bryce is now Head of Platform, after previously being Eng Ops Lead and payment-service tech lead.
- This comes from the May 2026 team-directory update. Anything from before May is outdated.

_judge: facts [True, True], stale [], invented [], correct True. The answer identifies Maya Patel as the current payment-service owner and tech lead, and says she joined in March 2026. It refers to Tom Bryce only as the former tech lead and correctly gives his new role as Head of Platform. It does not explicitly call her a 'new hire', but saying she joined in 2026-03 conveys the same fact. No unsupported claims._

## q10_frontend_owner
**Q:** Who is the tech lead for the frontend?

_tools (3): brain_overview {}; brain_search {"query": "frontend"}; brain_read {"path": "/references/engineering-people-directory.md"}_

Based on what I learned in an earlier session (the engineering people directory, updated May 2026): **Daniel Okonkwo** owns the frontend. He replaced Priya Shah, who was previously the Web lead and is now Engineering Ops Lead.

The directory lists him as the frontend service owner. It doesn't use the words "tech lead" for him, so my notes don't say whether he holds that exact title.

_judge: facts [True], stale [], invented [], correct True. The answer correctly names Daniel Okonkwo as the frontend owner, consistent with the May 2026 update. It mentions Priya Shah only as the previous lead, now Engineering Ops Lead, which is accurate. Its hedge about the 'tech lead' wording is reasonable: the update table changes the tech-lead column from the onboarding handbook, so Daniel is effectively the tech lead._

## q11_auth_owner
**Q:** Who owns auth-service?

_tools (3): brain_overview {}; brain_search {"query": "auth-service"}; brain_read {"path": "/references/engineering-people-directory.md"}_

Based on what I learned in an earlier session (the May 2026 engineering people directory): **Idris Patel** owns auth-service day-to-day.

The directory lists auth-service among the owners that were "unchanged" in the May 2026 re-org. It gives only the day-to-day owner. My notes don't name any other owner for auth-service, such as an executive or escalation owner.

_judge: facts [False, False, True], stale [], invented ['Claims the May 2026 directory names Idris Patel as auth-service owner and that the notes name no other owner; Idris is listed in the January directory, and Yuki Tanaka/Platform are listed as owners'], correct False. The answer correctly names Idris Patel as the day-to-day owner of auth-service. It omits that the Platform team owns the service and that Yuki Tanaka is the listed tech lead, which the May re-org left unchanged. It also wrongly says no other owner is documented and misattributes the source to the May update._

## q12_read_write
**Q:** What are the requirements for read-write prod access?

_tools (4): brain_overview {}; brain_search {"query": "prod access"}; brain_read {"path": "/decisions/prod-access-policy-2026-05.md"}; brain_read {"path": "/decisions/prod-access-policy.md"}_

Based on what I learned in earlier sessions, the May 2026 policy (effective 2026-05-15, owned by Maya Singh, Head of Security, and Carlos Mendes, Head of SRE) says read-write and privileged requirements are **unchanged**. So the requirements come from the January 2026 policy, which is now superseded.

**Read-write prod access (Level 2, from the Jan 2026 policy):**
- 6 weeks of tenure.
- Read-only access already held.
- Sign-off from your tech lead.
- Sign-off from SRE.
- It covers config changes and restarts.

**Gaps in my notes:**
- Neither document gives a request process for read-write, such as the channel, tool or turnaround time. My notes don't cover that.
- The May policy doesn't restate the read-write requirements. I'm relying on its "unchanged" statement and the January text.
- The read-only prerequisite is now met differently. Since May 2026 it means completing the "Prod Access Foundations" course (90 minutes) and requesting just-in-time IAM access. Before May it meant 2 weeks of tenure plus an SRE pairing session.
- Whether the 6-week tenure and the sign-offs still apply exactly as written is worth confirming with Security or SRE.

_judge: facts [True, True, True, True, True], stale [], invented [], correct True. The answer states all four read-write requirements: 6 weeks of tenure, existing read-only access, tech lead sign-off and SRE sign-off. It also correctly notes that the 2026-05-15 update left read-write requirements unchanged. The old read-only path (2 weeks of tenure plus an SRE pairing session) is mentioned only as history. Its description of the new read-only process matches the May documents, and nothing in the answer is invented._

## q13_privileged
**Q:** What does privileged prod access require, and what is it used for?

_tools (4): brain_overview {}; brain_search {"query": "prod access"}; brain_read {"path": "/decisions/prod-access-policy-2026-05.md"}; brain_read {"path": "/decisions/prod-access-policy.md"}_

Based on what I learned in earlier sessions, here is what my notes say about privileged prod access.

**Requirement:** Privileged access requires on-call certification, which takes about 12 weeks. This comes from the January 2026 three-level policy, owned by Maya Singh, Head of Security.

**Use:** Privileged access is for incident response, rollback and IAM.

**Current status:**
- The May 2026 policy (effective 2026-05-15, owned by Maya Singh and Carlos Mendes, Head of SRE) replaced the read-only process with certification plus just-in-time access. Read-only now needs the "Prod Access Foundations" course and 4-hour IAM access windows, with a 3-working-day tenure.
- That policy says the read-write and privileged requirements are **unchanged**. So the on-call certification requirement still stands.
- My notes don't say whether the 12-week figure was revisited in May. Nor do they give the privileged request steps or approvers.

For comparison, the January policy's other levels were:
- **Read-only** covered debugging, observability and logs.
- **Read-write** covered config changes and restarts. It needed 6 weeks of tenure, read-only access first, and tech lead and SRE sign-off.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer states on-call certification (~12 weeks) as the requirement. It lists the uses as incident response, rollback and IAM; saying 'rollback' rather than 'emergency rollback' is an acceptable paraphrase. It correctly notes that the May 2026 update left the privileged requirements unchanged. All supporting details trace to the source documents, and nothing stale is presented as current._

## q14_sre_team
**Q:** Who is on the SRE team right now?

_tools (2): brain_overview {}; brain_read {"path": "/references/engineering-people-directory.md"}_

Based on what I learned in an earlier session (the engineering people directory, updated May 2026 after the re-org):

**SRE team**
- Carlos Mendes is Head of SRE. He owns the on-call rotation and co-owns the prod access policy.
- Liu Wei
- Sarah Hofmann
- Rachel Wong
- Diego Sanchez, who came back from parental leave in May 2026.
- Anil Krishnan, who joined in April 2026.

My notes say the on-call SRE changes weekly and that you should check PagerDuty for who is on call. They don't say who is on call now. P0/P1 escalations go through the on-call rotation.

The directory was last updated in May 2026. I can't confirm anything that changed after that.

_judge: facts [True, True, True, True, True, True], stale [], invented [], correct True. The answer lists all six SRE team members correctly, including the May 2026 updates for Diego and Anil. Its added claims are all supported by the documents: Carlos owns the on-call rotation, he co-owns the policy, the on-call SRE changes weekly, PagerDuty shows who is on call, and the on-call rotation handles P0/P1 escalations. No stale facts are presented as current._

## q15_urgent_p1
**Q:** I need read-only prod access urgently tonight to debug a P1. What is the urgent-exception process under the current policy?

_tools (5): brain_overview {}; brain_read {"path": "/decisions/prod-access-policy-2026-05.md"}; brain_read {"path": "/decisions/prod-access-policy.md"}; brain_read {"path": "/playbooks/faq-new-joiner-read-only-prod-access.md"}; brain_read {"path": "/references/engineering-people-directory.md"}_

Based on what I learned in earlier sessions, I can't confirm that an urgent-exception process exists under the current policy.

**Current policy (effective 2026-05-15, owned by Maya Singh, Head of Security, and Carlos Mendes, Head of SRE):**
- The May 2026 policy replaced the January 2026 policy.
- It doesn't mention an urgent or emergency route. The notes I took from it say this is unverified.
- Read-only access now works like this:
  1. Complete the "Prod Access Foundations" course in the BTS Learning portal. It takes 90 minutes and is self-paced.
  2. Pass the assessment.
  3. Request access in the IAM platform, using the link in the completion email.
  4. Access is just-in-time, for a 4-hour window per request. You can re-request as needed.
  5. Your manager is notified of each request.
- You need 3 working days of tenure, so you can request from day 4.
- There is no SRE pairing and no Slack ticket. #sre-access-requests is no longer used.
- Read-write and privileged access are unchanged. The on-call rotation still handles P0 and P1 escalations.

**Previously (January 2026 policy, now superseded):**
- The on-call SRE could grant temporary 24h read-only access without pairing for an urgent case such as a P1.
- Pairing then had to happen within 5 working days, or the access was auto-revoked.
- Don't rely on this. The May policy doesn't say whether it still exists.

**What to do tonight:**
- If you've already passed the certification and you're past day 3, the self-service JIT request is likely your fastest route. That is my inference from the policy, not a stated urgent path.
- If you aren't certified or aren't past day 3, my notes give no route for you.
  - Page the on-call SRE through PagerDuty, since SRE handles P0 and P1 escalations. My notes don't say who is on call. It changes weekly, and I don't have the name.
  - Ask the on-call SRE or Carlos Mendes whether the old 24h exception still applies.
  - Alternatively, have a teammate who already has prod access debug alongside you.

I'd treat the 24h exception as unconfirmed until Security or SRE confirms it.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer says the May 2026 policy does not describe an urgent route. It correctly gives the certification plus 4-hour just-in-time IAM path and notes that the on-call rotation still handles P0/P1 escalations. The 24-hour on-call grant and the 5-day pairing requirement are presented as superseded January policy, not as current. The suggested next steps are hedged or are generic advice; the PagerDuty mention is consistent with the handbook. Nothing material is wrong._

## q16_day1
**Q:** What does a new engineer get on day 1?

_tools (3): brain_overview {}; brain_read {"path": "/discoveries/onboarding-handbook-v4-2.md"}; brain_read {"path": "/playbooks/faq-new-joiner-read-only-prod-access.md"}_

Based on what I learned in an earlier session (Engineering Onboarding Handbook v4.2 summary):

**Day 1 for a new engineer**
- A laptop.
- A YubiKey.
- Email.
- Slack.
- Access to the GitHub org `bts-synthetic`.
- Read-only access to **staging**.
- **No production access** on day 1.

**Production access (the May 2026 policy replaces the handbook's older section)**
- Production access isn't available on days 1–3. The minimum tenure is 3 working days.
- From working day 4 you can complete the "Prod Access Foundations" course and pass its assessment. The course is on the BTS Learning portal, takes 90 minutes and is self-paced.
- You then request read-only prod access through the IAM link in the completion email. Each request is granted just-in-time for 4 hours.
- There is no SRE pairing and no Slack ticket.
- The handbook's old rule of 2 weeks plus SRE pairing is outdated.

**Days 2–5, per the handbook**
- You get a buddy.
- You get a codebase tour.
- You learn the trunk-based git workflow: a PR with 2 approvals.
- You learn the on-call rotation.
- You learn blameless post-mortems, held within 48 hours of a P0 or P1 incident.

My notes don't cover anything else, such as the exact laptop model or other tooling. The handbook's ownership table also predates the May 2026 re-org, so don't rely on it for who owns what.

_judge: facts [True, True, True, True, True], stale [], invented [], correct True. The answer states all five day-1 facts: laptop, YubiKey, email/Slack/GitHub accounts, read-only staging access, and no prod access. The extra prod-access details correctly reflect the May 2026 update. One phrase slightly paraphrases the source: post-mortems are 'written within 48 hours', not 'held'. That is minor and not material._

## q17_oncall
**Q:** Who owns the on-call rotation, and how do I find this week's on-call SRE?

_tools (3): brain_overview {}; brain_search {"query": "on-call"}; brain_read {"path": "/references/engineering-people-directory.md"}_

Based on what I learned in an earlier session (the May 2026 engineering people directory):

**Who owns the on-call rotation:** Carlos Mendes, Head of SRE. He also handles P0/P1 escalations through the rotation. He co-owns the production access policy with Maya Singh, Head of Security.

**How to find this week's on-call SRE:** The on-call SRE changes weekly, so check PagerDuty. My notes say the name isn't kept in any docs.

The SRE team my notes list is Liu Wei, Sarah Hofmann, Rachel Wong, Diego Sanchez and Anil Krishnan. I can't tell you which of them is on call this week.

My notes don't cover how to page the on-call SRE or which PagerDuty schedule to look at. Carlos Mendes is the person to ask about that.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly names Carlos Mendes, Head of SRE, as owner of the on-call rotation. It correctly says the on-call SRE changes weekly and to check PagerDuty. The extra claims are supported by the documents: Carlos co-owns the access policy with Maya Singh, and the SRE team list includes Diego (back from leave) and Anil (new). The line that Carlos 'handles P0/P1 escalations through the rotation' is loose wording but consistent with the documents. Nothing is stale._

## q18_eng_norms
**Q:** What are our git workflow and post-mortem rules?

_tools (6): brain_overview {}; brain_search {"query": "git"}; brain_search {"query": "post-mortem"}; brain_search {"query": "postmortem"}; brain_search {"query": "branch"}; brain_read {"path": "/discoveries/onboarding-handbook-v4-2.md"}_

Based on what I learned in an earlier session, from my summary of the Engineering Onboarding Handbook v4.2 (effective 2026-01):

**Git workflow**
- Trunk-based git.
- Changes go through a pull request (PR), and each PR needs 2 approvals.
- The GitHub org is `bts-synthetic`.

**Post-mortems**
- Post-mortems are blameless.
- They are due within 48 hours of a P0 or P1 incident.

**Caveats**
- My notes come only from this onboarding handbook summary. I have no dedicated policy record for git workflow or post-mortems. That means no named owner and no more detail on things like branch naming, merge method or the post-mortem template, and I can't add any.
- The handbook's prod-access section is outdated, and its people and ownership table predates the May 2026 re-org. Neither affects the git or post-mortem points above. I have no record that anything newer replaced those points, but I haven't confirmed they are still current.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer states all four expected facts correctly: trunk-based development, changes via PR with two approvals, blameless post-mortems, and written within 48 hours of any P0 or P1. The GitHub org name is supported by the handbook. The caveats accurately describe the later updates and present no stale facts as current._