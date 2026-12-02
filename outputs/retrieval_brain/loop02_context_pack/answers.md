## q01_ro_process
**Q:** What is the current process for a new engineer to get read-only production access?

_tools (1): brain_context {}_

Based on what I learned in earlier sessions, the process changed on 2026-05-15. A May 2026 policy replaced the January 2026 one. The new policy is co-owned by Maya Singh (Head of Security) and Carlos Mendes (Head of SRE).

**Current process for read-only prod access**
1. **Days 1–3:** You can't get prod access yet. The minimum tenure is 3 working days, down from 2 weeks, so you can request from working day 4. Until then you have the day-1 read-only staging account.
2. **From day 4:** Complete the "Prod Access Foundations" course in the BTS Learning portal. It takes 90 minutes, is self-paced, and ends with an assessment you must pass.
3. **After passing:** Request access in the IAM platform, using the link in the completion email.
4. **Access window:** Access is just-in-time. Each request gives you a 4-hour window, and you re-request when it lapses.
5. **Manager:** Your manager is notified of each request. Manager sign-off is needed only for the initial certification, so it's worth giving your manager a heads-up.

**What no longer applies:** SRE pairing, the Slack ticket in #sre-access-requests, and the 2-week tenure.

**Other points from my notes**
- Existing read-only holders keep their access through 2026-06-30. After that they must be certified.
- Read-write and privileged access requirements are unchanged.
- P0/P1 escalations go through the on-call rotation.

**Unverified**
- The new policy doesn't mention the old urgent 24-hour on-call-SRE exception. I don't know whether it still exists. If you need access before day 4, ask Carlos Mendes or the on-call SRE.
- My notes don't detail how the manager's initial-certification sign-off works.
- The Engineering Onboarding Handbook v4.2 still describes the old process (2 weeks plus SRE pairing). That section is outdated.

_judge: facts [True, True, True, True, True], stale [], invented [], correct True. The answer states all five expected facts correctly: the course and assessment, 90 minutes self-paced, the IAM platform request via the completion-email link, the 4-hour just-in-time window, and no SRE pairing or Slack ticket. Stale items appear only as 'no longer applies'. The other details are supported by the documents: 3 working days of tenure, manager notification, migration through 2026-06-30, and the staging account. Flagging the urgent-access exception as unverified is a cautious hedge, not an invention._

## q02_tenure
**Q:** How long does a new engineer have to be at the company before they can get read-only prod access?

_tools (1): brain_context {}_

Based on what I learned in an earlier session, the answer changed with the May 2026 Production Access Policy, effective 2026-05-15.

**Current answer: 3 working days.** A new engineer can request read-only prod access from working day 4. The old requirement was 2 weeks.

The policy's owners are Maya Singh (Head of Security) and Carlos Mendes (Head of SRE). It changed because of the April incident review, a pairing backlog of 3 weeks, and the growth from 40 to 280 engineers.

Tenure isn't the only requirement. From day 4, the steps are:
1. Complete the "Prod Access Foundations" course in the BTS Learning portal. It's self-paced and takes about 90 minutes. Then pass the assessment.
2. Request access in the IAM platform, using the link in the completion email.
3. Access is just-in-time. Each request gives a 4-hour window, and you re-request as needed.
4. Your manager is notified of each request. Manager sign-off is needed only for the initial certification.

SRE pairing and the Slack ticket in #sre-access-requests are no longer required.

On day 1 you get read-only staging access only, with no prod.

**Gaps in my notes:**
- The new policy doesn't say whether the old urgent 24-hour on-call-SRE exception still exists. That is unverified, so ask Security or SRE.
- Before day 4, the policy gives no route to prod access.

_judge: facts [True, True], stale [], invented [], correct True. The answer states the current tenure requirement of 3 working days, with access possible from day 4. It mentions the 2-week requirement only as the old rule. The supporting details all match the documents: the course, the IAM platform request, the 4-hour just-in-time window, manager notification, the policy owners and the reasons for the change. The flagged gap about the urgent-access exception is accurate, since the new policy does not address it._

## q03_policy_meta
**Q:** When did the current production access policy take effect, and who owns it?

_tools (1): brain_context {}_

Based on what I learned in earlier sessions, the current production access policy is the May 2026 certification and just-in-time version.

- **Effective date:** 2026-05-15.
- **Owners:** Maya Singh (Head of Security) and Carlos Mendes (Head of SRE) co-own it.

This policy replaced the earlier January 2026 policy. My notes give these reasons for the change: the April incident review (PROD-INC-04-2026), a pairing backlog that reached 3 weeks, growth from 40 to 280 engineers, and SOC2 auditability.

Under the new policy, read-only access works like this:
- The engineer completes the "Prod Access Foundations" course and passes the assessment.
- Access is then requested through the IAM platform and granted just-in-time for 4 hours per request.
- Tenure is 3 working days, down from 2 weeks.
- SRE pairing and Slack tickets are no longer used.

My notes don't say whether the old urgent 24-hour on-call SRE exception still exists. That is unverified, so ask Security or SRE.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer states the 2026-05-15 effective date, that it replaced the January 2026 policy, and co-ownership by Maya Singh and Carlos Mendes. The additional details all match the May update. Flagging the urgent-access exception as unverified is appropriate, since the update does not address it._

## q04_why_changed
**Q:** Why was the January 2026 prod access policy replaced?

_tools (1): brain_context {}_

Based on what I learned in an earlier session, the January 2026 prod access policy was replaced by the Production Access Policy that took effect on 2026-05-15. Maya Singh (Head of Security) and Carlos Mendes (Head of SRE) own the new policy.

My notes give these reasons for the replacement:
- **April incident review:** the review was PROD-INC-04-2026.
- **SRE pairing backlog:** the backlog for pairing reached 3 weeks.
- **Growth:** engineering grew from 40 to 280 engineers.
- **SOC2 auditability.**

**What replaced it for read-only access:**
- The old rules were a 2-week tenure, SRE pairing and a Slack ticket in #sre-access-requests.
- The new rules are an online "Prod Access Foundations" certification (90 minutes, self-paced) and a just-in-time IAM request. Each request gives a 4-hour window.
- Tenure drops to 3 working days, so a new joiner can request from day 4.
- Existing read-only holders keep their access through 2026-06-30 and must be certified after that.
- Read-write and privileged requirements are unchanged.

My notes don't say whether the old urgent 24-hour on-call SRE exception still exists. That is unverified, so ask Security or SRE.

_judge: facts [True, True, True, False], stale [], invented [], correct True. The answer correctly cites the April incident review PROD-INC-04-2026, the 3-week pairing backlog, and growth from 40 to 280 engineers. Fact 4 is incomplete: it says only 'SOC2 auditability' and omits that the new model is faster. That gap is minor, nothing stated is wrong or stale, and the extra details about the new process match the May update._

## q05_migration
**Q:** I already got read-only prod access under the old policy. Do I keep it?

_tools (1): brain_context {}_

Based on what I learned in earlier sessions about the May 2026 Production Access Policy (effective 2026-05-15, owned by Maya Singh, Head of Security, and Carlos Mendes, Head of SRE): **only temporarily.**

- **Grace period:** Existing read-only holders keep their access through **2026-06-30**. After that date they must be certified under the new process.
- **How to get certified:**
  1. Complete the "Prod Access Foundations" course in the BTS Learning portal. It takes 90 minutes and is self-paced.
  2. Pass the assessment.
  3. Request access in the IAM platform, using the link in the completion email.
- **After certification:** Access is just-in-time. Each request gives a 4-hour window, and you re-request as needed. Your manager is notified of each request. Manager sign-off is needed only for the initial certification.
- **No longer used:** SRE pairing and the #sre-access-requests Slack ticket.
- **Unchanged:** Read-write and privileged access requirements are the same as before. The on-call rotation still handles P0/P1 escalations.

My notes don't cover whether the old access is cut off automatically on 2026-06-30. They also don't cover what happens if you miss the deadline. Ask Security (Maya Singh) or SRE (Carlos Mendes) about either.

_judge: facts [True, False], stale [], invented [], correct True. The answer correctly says existing access lasts through 2026-06-30 and that holders must then certify under the new process. However, it never states the consequence in the doc: you lose access if you don't certify. It even says its notes don't cover what happens if you miss the deadline, so fact 2 is not clearly hit. Its 'only temporarily' framing still leads the user to the right action: certify before 6/30. The certification details are accurate, nothing stale is cited, and nothing is invented._

## q06_head_eng
**Q:** Who is the Head of Engineering?

_tools (1): brain_context {}_

Based on what I learned in earlier sessions, **Yuki Tanaka** is the Head of Engineering. Yuki has held the role since 2026-04-15 and was previously Head of Platform.

This changed in the April 2026 re-org:
- Anika Reddy no longer runs Engineering. She has been Chief AI Officer since 2026-04-01.
- Tom Bryce is now Head of Platform. Before that he was Engineering Ops Lead.
- Priya Shah is now Engineering Ops Lead.

Older notes and the onboarding handbook v4.2 people table predate the re-org, so don't rely on them for this.

_judge: facts [True, True], stale [], invented ["Calls it the 'April 2026 re-org'; the document names it the May 2026 re-org (though effective dates fall in April)"], correct True. The answer correctly names Yuki Tanaka as Head of Engineering, effective 2026-04-15, and says Anika Reddy moved to Chief AI Officer effective 2026-04-01. Anika is mentioned only as history. The other re-org details are accurate. The one discrepancy is labelling it the 'April' re-org instead of the 'May' re-org, which is minor and not material to the question._

## q07_head_platform
**Q:** Who is the Head of Platform?

_tools (1): brain_context {}_

Based on what I learned in an earlier session (the May 2026 team directory update): **Tom Bryce is the Head of Platform.**

- This changed in the May 2026 re-org. Tom Bryce was previously Engineering Ops Lead and the payment-service tech lead.
- Yuki Tanaka was Head of Platform before that. Yuki has been Head of Engineering since 2026-04-15.
- Karim El Sayed is also listed under Platform in my notes, but they don't give his role.

_judge: facts [True, True], stale [], invented ["Claims the notes don't give Karim El Sayed's role, but the January directory lists him as 'Mid'"], correct True. The answer correctly names Tom Bryce as Head of Platform after the May 2026 re-org. It says Yuki Tanaka held the role before him, which covers the replacement fact. Yuki is mentioned only as the previous holder, so no stale fact is presented as current. The side remark that the notes give no role for Karim is slightly inaccurate, since he is listed as 'Mid', but this is not material to the question._

## q08_eng_ops
**Q:** Who is the Engineering Ops Lead?

_tools (1): brain_context {}_

Based on what I learned in an earlier session (the May 2026 team directory update), **Priya Shah is the Engineering Ops Lead**. She was previously the Web lead.

The role changed hands in the May 2026 re-org. Tom Bryce used to be Eng Ops Lead and payment-service tech lead. He is now Head of Platform. Older notes and the Onboarding Handbook v4.2 ownership table predate that re-org, so they are outdated on this point.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly names Priya Shah as Engineering Ops Lead and says she was previously the Web lead. It mentions Tom Bryce only as the former holder of the role, which is history rather than a stale claim. His move to Head of Platform is supported by the documents. Calling the handbook's key-people and ownership tables outdated is reasonable; no material errors._

## q09_payment_owner
**Q:** Who is the tech lead for payment-service?

_tools (1): brain_context {}_

Based on what I learned in an earlier session (the May 2026 engineering directory), **Maya Patel** is the owner of payment-service. She joined in March 2026.

- My notes call her the "service owner" of payment-service. They don't use the exact title "tech lead" for her, so that part is an inference.
- **Tom Bryce** was previously the payment-service tech lead. He is now Head of Platform, so he no longer holds that role.

_judge: facts [True, True], stale [], invented [], correct True. The answer names Maya Patel and correctly says she joined in March 2026. It does not explicitly call her a 'new hire', but saying she joined in March 2026 covers that fact. Tom Bryce is mentioned only as the previous holder of the role. The caveat about the 'tech lead' wording is reasonable: the update table lists the change under service ownership, replacing the earlier 'Tech lead' column. Nothing in the answer is invented._

## q10_frontend_owner
**Q:** Who is the tech lead for the frontend?

_tools (1): brain_context {}_

Based on what I learned in an earlier session (the May 2026 team directory update), **Daniel Okonkwo** owns the frontend service. Priya Shah owned it before him. She is now Engineering Ops Lead.

My notes list Daniel as the frontend "service owner". They don't use the exact title "tech lead", so I'm treating the two as the same role. I haven't verified that.

_judge: facts [True], stale [], invented [], correct True. The answer names Daniel Okonkwo, which matches the expected fact. It mentions Priya Shah only as the previous owner, so it does not cite the stale fact as current. Its claim that Priya is now Engineering Ops Lead is supported by the May 2026 directory update. The answer's caveat about 'service owner' versus 'tech lead' is reasonable, since the update's table lists frontend under the service ownership changes._

## q11_auth_owner
**Q:** Who owns auth-service?

_tools (2): brain_search {"query": "auth-service"}; brain_context {}_

Based on what I learned in an earlier session (the engineering people directory, updated May 2026): **Idris Patel** is the day-to-day owner of auth-service. The directory lists it among the service owners that were unchanged in the May 2026 re-org.

The directory also names **Karim El Sayed** under "Platform", in the same line as auth-service. My notes don't say whether he has any ownership role for auth-service. The Head of Platform is Tom Bryce.

My notes don't cover a formal or executive owner of auth-service beyond Idris Patel. For services that aren't listed, the onboarding handbook suggests running `gh repo view --json owners <service>`.

_judge: facts [False, False, True], stale [], invented ["Claim that Karim El Sayed is named 'in the same line as auth-service' in the directory"], correct False. The answer correctly names Idris Patel as the day-to-day owner of auth-service. It never clearly says the Platform team owns the service. It also omits Yuki Tanaka, who remains the listed tech lead because service ownership was unchanged by the re-org. Instead it says the notes cover no formal owner beyond Idris and points to Tom Bryce as Head of Platform, which could send someone to the wrong person. It also invents a link between Karim El Sayed and auth-service._

## q12_read_write
**Q:** What are the requirements for read-write prod access?

_tools (2): brain_context {}; brain_read {"path": "/decisions/prod-access-policy.md"}_

Based on what I learned in earlier sessions, here are the requirements for read-write prod access.

**Read-write requirements**
- You need 6 weeks of tenure.
- You need read-only access first.
- You need sign-off from your tech lead.
- You need sign-off from SRE.
- Read-write covers config changes and restarts.

**Source and caveats**
- These requirements come from the January 2026 Production Access Policy, owned by Maya Singh (Head of Security). That policy has since been superseded.
- The May 2026 policy (effective 2026-05-15, owners Maya Singh and Carlos Mendes, Head of SRE) says read-write and privileged requirements are **unchanged**. So the figures above should still apply.
- The May policy does not restate the read-write details. My notes only have them from the older document.
- The May policy changed how you get the read-only prerequisite:
  - You complete the "Prod Access Foundations" certification (BTS Learning portal, 90 minutes).
  - You request access just-in-time in the IAM platform, for 4-hour windows.
  - The old SRE pairing is gone.
  - The tenure for read-only dropped from 2 weeks to 3 working days.
- My notes don't say how the tech lead and SRE sign-offs are requested now. They don't say whether the 6-week tenure is counted differently under the new policy, or whether read-write access is also just-in-time. To confirm, ask Maya Singh (Security) or Carlos Mendes (SRE).

_judge: facts [True, True, True, True, True], stale [], invented [], correct True. The answer states all five expected facts: 6 weeks of tenure, read-only access first, tech lead sign-off, SRE sign-off, and that the 2026-05-15 update left these requirements unchanged. The added details about the new read-only process match the May update, and the January material is clearly framed as history. The caveats about unknowns are appropriate and introduce nothing unsupported._

## q13_privileged
**Q:** What does privileged prod access require, and what is it used for?

_tools (2): brain_context {}; brain_read {"path": "/decisions/prod-access-policy.md"}_

Based on what I learned in earlier sessions, here is what my notes say.

**Requirement:** Privileged is the third and highest access level. It requires on-call certification, which takes about 12 weeks.

**Use:** Privileged access is for incident response, rollback and IAM.

**Currency:** The May 2026 policy (effective 2026-05-15, owned by Maya Singh and Carlos Mendes) changed only the read-only process. It lists the read-write and privileged requirements as "unchanged". It does not restate them, so the details above come from the January 2026 policy, which that update superseded. They should still hold, but the May document doesn't spell them out. My notes also don't cover how privileged access is requested or approved.

**Related notes:**
- Carlos Mendes (Head of SRE) runs the on-call rotation, which handles P0/P1 escalations.
- Maya Singh (Head of Security) co-owns the policy.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer states the requirement as on-call certification taking about 12 weeks, and the uses as incident response, rollback and IAM. 'Rollback' and 'IAM' are slightly abbreviated paraphrases of 'emergency rollback' and 'IAM changes', but they convey the facts. It correctly notes that the May update left privileged requirements unchanged. The supporting claims about Carlos and Maya are backed by the documents._

## q14_sre_team
**Q:** Who is on the SRE team right now?

_tools (1): brain_context {}_

Based on what I learned in an earlier session (the May 2026 team directory update), the SRE team is:

- **Carlos Mendes**: Head of SRE. He owns the on-call rotation and co-owns the prod access policy.
- **Liu Wei**
- **Sarah Hofmann**
- **Rachel Wong**
- **Diego Sanchez**: back from parental leave in May 2026.
- **Anil Krishnan**: joined in April 2026.

My notes don't say who is on call this week. The on-call SRE changes weekly, and that isn't in the docs. My notes say to check PagerDuty.

The roster comes from the May 2026 directory, and I haven't seen anything newer. If someone joined or left after that, my notes wouldn't show it.

_judge: facts [True, True, True, True, True, True], stale [], invented [], correct True. The answer lists all six expected team members with correct details and treats Diego as back from parental leave, so no stale fact is presented as current. The extra claims are supported by the documents: Carlos owns the on-call rotation, co-owns the policy per the May update, and PagerDuty is named in the handbook._

## q15_urgent_p1
**Q:** I need read-only prod access urgently tonight to debug a P1. What is the urgent-exception process under the current policy?

_tools (1): brain_context {}_

Based on what I learned in earlier sessions, here is where things stand.

**The current policy has no documented urgent-exception process.** Under the Production Access Policy of 2026-05-15, owned by Maya Singh (Head of Security) and Carlos Mendes (Head of SRE), the old urgent 24h on-call-SRE exception isn't mentioned. I can't verify whether it still exists, so I won't tell you it does.

**Standard route, which is the only one I can confirm**
1. You must have passed 3 working days of tenure. You can request from day 4.
2. Complete the "Prod Access Foundations" course in the BTS Learning portal. It takes 90 minutes and is self-paced. Then pass the assessment.
3. Use the IAM-platform link in the completion email to request read-only access. It is granted just-in-time for a 4-hour window per request. You can re-request as needed.
4. Your manager is notified of each request. Manager sign-off is needed only for the initial certification.

There is no SRE pairing and no Slack ticket. #sre-access-requests is no longer used.

**For the P1 tonight**
- P0/P1 escalations go through the on-call rotation, which Carlos Mendes owns. My notes don't say who is on call. That changes weekly and is in PagerDuty.
- Ask Security (Maya Singh) or SRE (Carlos Mendes, or the on-call SRE) whether an urgent exception still exists. Treat that as unconfirmed until they answer.
- If you haven't passed the certification or the tenure period, my notes give no route for you. The fallback is to have a teammate who already has prod access debug with you. Staging read-only access is available from day 1.

**Previously (before 2026-05-15)**, there was a 2-week tenure, SRE pairing, a Slack ticket and an urgent 24h exception. These are superseded.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer says the 2026-05-15 policy has no documented urgent exception, and it lays out the current certification plus just-in-time 4-hour IAM path. It notes that the on-call rotation still handles P0/P1 escalations. It labels the 24-hour exception as part of the superseded process rather than current policy. The teammate-debugging fallback is generic advice, not a policy claim._

## q16_day1
**Q:** What does a new engineer get on day 1?

_tools (1): brain_context {}_

Based on what I learned in an earlier session, from the Engineering Onboarding Handbook v4.2 summary:

**Day 1 for a new engineer**
- Laptop
- YubiKey
- Email
- Slack
- GitHub org `bts-synthetic`
- Read-only **staging** access

**No production access on day 1.** This still holds under the May 2026 Production Access Policy (effective 2026-05-15, owned by Maya Singh and Carlos Mendes). That policy replaced the handbook's old prod-access section, which required 2 weeks of tenure and SRE pairing. Production access now works like this:
- You need 3 working days of tenure, so you can request from day 4.
- Complete the "Prod Access Foundations" course (90 minutes, self-paced) in the BTS Learning portal and pass the assessment.
- Request read-only access in the IAM platform, using the link in the completion email.
- Access is just-in-time, in 4-hour windows. You re-request when a window ends.
- Your manager is notified of each request.
- There is no SRE pairing and no Slack ticket.

**Days 2–5, per the handbook**
- You get a buddy and a codebase tour.
- You learn trunk-based git: PRs need 2 approvals.
- You learn about the on-call rotation.
- You learn about blameless post-mortems, held within 48 hours of a P0/P1.

**Caveats**
- The handbook's people and ownership table predates the May 2026 re-org, so don't rely on it. For example, Yuki Tanaka is now Head of Engineering.
- My notes don't say whether the old urgent 24-hour on-call-SRE exception for prod access still exists. If you need prod before day 4, ask Security or SRE.

_judge: facts [True, True, True, True, True], stale [], invented [], correct True. The answer lists every day-1 item: laptop, YubiKey, email/Slack/GitHub (bts-synthetic) accounts and read-only staging access. It correctly states there is no prod access on day 1. Its extra details on the May 2026 prod-access process (3 working days, the course, IAM platform, 4-hour just-in-time windows, manager notification, no pairing or Slack ticket) are accurate. It flags the old handbook rules as superseded rather than presenting them as current. Saying post-mortems are 'held' within 48 hours, where the handbook says 'written', is a minor paraphrase and not material._

## q17_oncall
**Q:** Who owns the on-call rotation, and how do I find this week's on-call SRE?

_tools (1): brain_context {}_

Based on what I learned in earlier sessions:

**Who owns the rotation:** Carlos Mendes, Head of SRE, owns the on-call rotation. The rotation handles P0/P1 escalations.

**How to find this week's on-call SRE:** The on-call SRE changes weekly. Check PagerDuty. My notes say the name isn't kept in any docs, so you won't find it in the team directory.

**SRE team members listed in my notes:** Liu Wei, Sarah Hofmann, Rachel Wong, Diego Sanchez and Anil Krishnan. Any of them could be on call in a given week. My notes don't say who is on call now.

My notes don't cover which PagerDuty schedule or service to look at, or which Slack channel to use.

_judge: facts [True, True], stale [], invented [], correct True. The answer names Carlos Mendes, Head of SRE, as owner of the rotation and points to PagerDuty, noting the rota changes weekly. The SRE list correctly includes Diego, who has returned, and Anil Krishnan. The claim that the name isn't kept in any docs is a fair paraphrase of the instruction to check PagerDuty. Nothing material is wrong._

## q18_eng_norms
**Q:** What are our git workflow and post-mortem rules?

_tools (3): brain_context {}; brain_search {"query": "post-mortem"}; brain_search {"query": "git"}_

Based on what I learned in an earlier session, my notes cover these two topics only thinly. They come from a one-line summary of the Engineering Onboarding Handbook v4.2 (dated January 2026, with no named owner).

**Git workflow**
- The handbook describes trunk-based development.
- Changes go through a pull request (PR) that needs 2 approvals.
- The company's GitHub org is `bts-synthetic`.
- For a service not listed in the handbook, the handbook suggests `gh repo view --json owners <service>` to find its owners.

**Post-mortems**
- Post-mortems are blameless.
- They are due within 48 hours of a P0 or P1 incident.
- P0/P1 escalations go through the on-call rotation, owned by Carlos Mendes (Head of SRE).

**What my notes don't cover**
- Branch naming and merge method.
- Branch protection and CI requirements.
- The post-mortem template, who writes or reviews it, and where it is published.
- Whether these rules changed in the May 2026 re-org. That re-org replaced the handbook's prod-access section and its ownership table. I have no newer source on git or post-mortems, so I can't confirm they are still current.

I have no policy record with a named owner for either topic. If you can share a newer or authoritative document, I can record it properly.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer states all four expected facts correctly: trunk-based development, PRs needing two approvals, blameless post-mortems, and a 48-hour deadline after any P0/P1. The extra claims are all supported by the documents: the bts-synthetic GitHub org, the gh command for finding owners, and Carlos owning the on-call rotation that handles P0/P1 escalations. It cites nothing stale and invents nothing material._