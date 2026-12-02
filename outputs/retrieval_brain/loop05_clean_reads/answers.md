## q01_ro_process
**Q:** What is the current process for a new engineer to get read-only production access?

_tools (2): brain_overview {}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/playbooks/faq-new-joiner-read-only-prod-access.md", "/decisions_

Based on what I learned in earlier sessions, the process changed on 2026-05-15. The new policy replaces the January 2026 one, which required SRE pairing and a Slack ticket. It is owned by Maya Singh (Head of Security) and Carlos Mendes (Head of SRE).

**Current process for read-only prod access**
1. **Days 1–3:** You can't get prod access yet, because the minimum tenure is 3 working days. In the meantime you can use the read-only staging account you get on day 1.
2. **From working day 4:** Complete the "Prod Access Foundations" course in the BTS Learning portal. It takes 90 minutes, is self-paced, and ends with an assessment you must pass.
3. **Request access:** Use the IAM-platform link in the course completion email.
4. **Access window:** Access is just-in-time. Each request gives you a 4-hour window, and you re-request when you need more time.
5. **Manager notification:** Your manager is notified of each request. Manager sign-off is needed only for the initial certification, so give your manager a heads-up.

**No longer required:** SRE pairing, and the Slack ticket in #sre-access-requests, which is no longer used. The old tenure requirement was 2 weeks.

**Transition:** People who already had read-only access keep it through 2026-06-30. After that they must be certified.

**Unverified:**
- The new policy doesn't say whether the old urgent exception still exists. Under that exception, the on-call SRE could grant 24h access without pairing. Ask Security or Carlos Mendes and the on-call SRE.
- My notes don't detail how the manager sign-off for initial certification works.

Read-write and privileged access requirements are unchanged. The onboarding handbook v4.2 is outdated on this point.

_judge: facts [True, True, True, True, True], stale [], invented [], correct True. All five expected facts are stated correctly. The stale facts appear only as history: pairing and the Slack ticket are listed as no longer required, and the 2-week tenure as the old requirement. The other details match the update: 3 working days of tenure, day 4 start, manager notification, the 2026-06-30 migration deadline, and the policy owners. Treating the urgent exception as unverified is a reasonable caveat rather than an invented claim._

## q02_tenure
**Q:** How long does a new engineer have to be at the company before they can get read-only prod access?

_tools (3): brain_overview {}; brain_search {"query": "prod access"}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/playbooks/faq-new-joiner-read-only-prod-access.md"]}_

**What changed:** The minimum tenure is now **3 working days**. You can request read-only prod access from **working day 4**. Before the 15 May 2026 policy, it was 2 weeks, plus SRE pairing and a Slack ticket.

I'm answering from what I learned in an earlier session about the May 2026 Production Access Policy. Maya Singh (Head of Security) and Carlos Mendes (Head of SRE) own it.

Tenure alone isn't enough. You also need to:
1. Complete the "Prod Access Foundations" course in the BTS Learning portal (90 minutes, self-paced) and pass the assessment.
2. Request access in the IAM platform, using the link in the completion email.
3. Use the access within the 4-hour just-in-time window each request grants. You re-request when it expires.

Your manager is notified of each request. Manager sign-off is needed only for the initial certification. There is no SRE pairing and no Slack ticket.

**Unverified:** My notes don't say whether the old urgent 24-hour on-call SRE exception still exists. The new policy doesn't mention it. If you need access before day 4, ask Security or SRE.

_judge: facts [True, True], stale [], invented [], correct True. The answer states the current requirement of 3 working days and says access can be requested from day 4. It presents 2 weeks only as the previous rule. The remaining details match the May 2026 policy, and the note about the urgent exception is flagged as unverified rather than asserted._

## q03_policy_meta
**Q:** When did the current production access policy take effect, and who owns it?

_tools (2): brain_overview {}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md"]}_

Based on what I learned in an earlier session, the current policy is the **Production Access Policy (certification + JIT, May 2026)**.

- **Effective date:** 15 May 2026.
- **Owners:** Maya Singh (Head of Security) and Carlos Mendes (Head of SRE).

This policy replaced the January 2026 version. That earlier policy was owned by Maya Singh alone.

My notes don't say whether the old urgent 24-hour on-call-SRE exception still exists under the new policy. Ask Security or SRE to confirm.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer gives the May 15, 2026 effective date and correctly names both owners, Maya Singh and Carlos Mendes, with their titles. It says the new policy replaced the January 2026 version. It mentions the January policy and Maya Singh's sole ownership only as history, not as current facts. The caveat about the urgent-access exception is accurate: the May update does not address it._

## q04_why_changed
**Q:** Why was the January 2026 prod access policy replaced?

_tools (2): brain_overview {}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/decisions/prod-access-policy.md"]}_

Based on what I learned in an earlier session, the January 2026 production access policy was replaced by the **Production Access Policy of 15 May 2026**. Maya Singh (Head of Security) and Carlos Mendes (Head of SRE) own the new policy.

**Reasons given in the May policy:**
- **April incident review:** the review is referenced as PROD-INC-04-2026.
- **Pairing backlog:** the SRE pairing step for read-only access had reached a backlog of 3 weeks.
- **Growth:** engineering grew from 40 to 280 engineers.
- **SOC2 auditability.**

**What changed:**
- The SRE pairing session and the Slack ticket in #sre-access-requests are gone.
- Read-only access now requires the 90-minute "Prod Access Foundations" certification course. After passing it, engineers request just-in-time IAM access in 4-hour windows.
- The tenure requirement dropped from 2 weeks to 3 working days, so engineers can request access from day 4.
- Existing read-only holders keep their access through 2026-06-30 and must be certified after that.
- The read-write and privileged requirements are unchanged.

**Unverified:** the May policy doesn't say whether the old urgent 24-hour on-call SRE exception still exists. Ask Security or SRE to confirm.

_judge: facts [True, True, True, False], stale [], invented [], correct True. The answer correctly cites the April incident review PROD-INC-04-2026, the 3-week pairing backlog, and the growth from 40 to 280 engineers. Fact 4 is only partly covered: the answer gives 'SOC2 auditability' but leaves out that the new model is faster. The rest of the content matches the May policy, with no stale or invented claims, so nothing material is wrong._

## q05_migration
**Q:** I already got read-only prod access under the old policy. Do I keep it?

_tools (2): brain_overview {}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/decisions/prod-access-policy.md", "/playbooks/faq-new-joiner-re_

Based on what I learned in an earlier session about the production access policy: **yes, but only temporarily.**

- Under the 2026-05-15 policy, owned by Maya Singh (Head of Security) and Carlos Mendes (Head of SRE), people who already hold read-only prod access under the old January 2026 policy **keep it through 2026-06-30**.
- After that date you must be certified to keep access. The steps are:
  1. Complete the "Prod Access Foundations" course in the BTS Learning portal. It takes 90 minutes and is self-paced.
  2. Pass the assessment.
  3. Request access through the IAM platform, using the link in the completion email.
- After certification, access is just-in-time. Each request gives a 4-hour window, and you re-request as needed. Your manager is notified of each request. Manager sign-off is only needed for the initial certification.
- SRE pairing and #sre-access-requests tickets are no longer used.

My notes don't cover whether anything happens automatically on 2026-06-30, such as the access being revoked. They also don't detail how the manager sign-off for the initial certification works. I'd confirm both with Security or SRE.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly says existing read-only access is kept through 2026-06-30. It also says that after that date you must complete the new certification to keep access. Its description of the new process (course, IAM platform, just-in-time 4-hour windows, manager notified) matches the May 2026 update. It slightly hedges on whether revocation is automatic, but it still clearly says certification is required to keep access, so this is not material._

## q06_head_eng
**Q:** Who is the Head of Engineering?

_tools (3): brain_overview {}; brain_search {"query": "Head of Engineering"}; brain_read_many {"paths": ["/references/engineering-people-directory.md"]}_

Based on what I learned in an earlier session (the engineering people directory, updated May 2026): **Yuki Tanaka is the Head of Engineering.** Yuki has held the role since 2026-04-15 and was previously Head of Platform.

This is a change from before the re-org:
- **Anika Reddy** no longer runs Engineering. She has been Chief AI Officer since 2026-04-01.
- **Tom Bryce** is now Head of Platform. He was previously Eng Ops Lead and the payment-service tech lead.

_judge: facts [True, True], stale [], invented [], correct True. The answer names Yuki Tanaka as Head of Engineering, effective 2026-04-15, which matches the May 2026 update. It also correctly says Anika Reddy moved to Chief AI Officer on 2026-04-01, presented as history rather than as her current role. The extra details are supported by the documents: Yuki was previously Head of Platform, and Tom Bryce is now Head of Platform after being Eng Ops Lead and payment-service tech lead. Describing the source as an 'engineering people directory' is a loose paraphrase of the team directory update, not a material claim. No stale or invented claims._

## q07_head_platform
**Q:** Who is the Head of Platform?

_tools (3): brain_overview {}; brain_search {"query": "Head of Platform"}; brain_read_many {"paths": ["/references/engineering-people-directory.md"]}_

Based on what I learned in an earlier session (the May 2026 engineering people directory), **Tom Bryce is the Head of Platform**.

- This is a change from before. Tom was previously the Eng Ops Lead and the payment-service tech lead.
- Yuki Tanaka held the Head of Platform role earlier. Yuki became Head of Engineering on 2026-04-15.
- My notes also list Karim El Sayed under Platform, but they don't say what his role is.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly names Tom Bryce as the current Head of Platform, promoted in the May 2026 re-org. It says he replaced Yuki Tanaka, who became Head of Engineering on 2026-04-15. Tom's earlier roles are correctly framed as history. It does not present Yuki as the current Head of Platform. The Karim remark understates the docs, which list him as Mid, but it is minor and not material._

## q08_eng_ops
**Q:** Who is the Engineering Ops Lead?

_tools (3): brain_overview {}; brain_search {"query": "Engineering Ops Lead"}; brain_read_many {"paths": ["/references/engineering-people-directory.md"]}_

Based on what I learned in an earlier session (the May 2026 engineering people directory), **Priya Shah is the Engineering Ops Lead**. Before the May 2026 re-org she was the Web lead.

Tom Bryce used to be Eng Ops Lead. He is now Head of Platform, so any older notes that name him for this role are out of date.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly names Priya Shah as Engineering Ops Lead and notes she previously led the Web team. It mentions Tom Bryce only as the former holder of the role, which counts as history rather than a current claim, and it correctly says he is now Head of Platform. Calling the source the 'May 2026 engineering people directory' is a loose paraphrase of the team directory update, not an invented fact._

## q09_payment_owner
**Q:** Who is the tech lead for payment-service?

_tools (3): brain_overview {}; brain_search {"query": "payment-service"}; brain_read_many {"paths": ["/references/engineering-people-directory.md"]}_

Based on what I learned in an earlier session, the current owner of payment-service is **Maya Patel**. She joined in March 2026 and took the service over from Tom Bryce.

- My notes list her as the "service owner" of payment-service. They don't use the title "tech lead" for her.
- Tom Bryce was previously the payment-service tech lead. After the May 2026 re-org he became Head of Platform.

If you need a "tech lead" in the strict sense, my notes don't say whether that title moved to Maya Patel along with ownership.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly names Maya Patel as the current payment-service owner and says she joined in March 2026. It presents Tom Bryce only as the previous holder, so no stale fact is cited as current. Its hedge about the exact 'tech lead' title is unnecessary, since the May update's change table replaces the tech lead entry. The hedge does not make the answer materially wrong._

## q10_frontend_owner
**Q:** Who is the tech lead for the frontend?

_tools (3): brain_overview {}; brain_search {"query": "frontend"}; brain_read_many {"paths": ["/references/engineering-people-directory.md"]}_

Based on what I learned in an earlier session (the May 2026 engineering people directory): **Daniel Okonkwo** is the owner of the frontend service. Priya Shah held that role before the May 2026 re-org. She is now Engineering Ops Lead.

My notes list Daniel as the "frontend" service owner. They don't use the phrase "tech lead" for him, so I'm assuming the two roles are the same. They also don't say whether anyone else shares the role.

_judge: facts [True], stale [], invented [], correct True. The answer names Daniel Okonkwo as the current frontend owner, which matches the May 2026 update. It mentions Priya Shah only as the previous holder of the role and correctly says she is now Engineering Ops Lead. The caveat that the notes say 'owner' rather than 'tech lead' is reasonable and does not introduce anything unsupported._

## q11_auth_owner
**Q:** Who owns auth-service?

_tools (3): brain_overview {}; brain_search {"query": "auth-service"}; brain_read_many {"paths": ["/references/engineering-people-directory.md"]}_

Based on what I learned in an earlier session (the engineering people directory, updated May 2026): **Idris Patel** owns auth-service day-to-day.

The directory lists this owner as unchanged by the May 2026 re-org. My notes don't name any other owner for auth-service, such as an escalation owner or a formal executive owner.

_judge: facts [False, False, True], stale [], invented [], correct False. The answer correctly names Idris Patel as the day-to-day owner of auth-service. It omits that the service belongs to the Platform team and that Yuki Tanaka is the listed tech lead, whose ownership is unchanged by the May re-org. It also wrongly says no other owner is recorded. The answer is incomplete on the main ownership facts._

## q12_read_write
**Q:** What are the requirements for read-write prod access?

_tools (3): brain_overview {}; brain_search {"query": "prod access"}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/decisions/prod-access-policy.md", "/references/engineering-peop_

Based on what I learned in earlier sessions (Production Access Policy, May 2026 and the earlier January 2026 policy):

**Read-write requirements are unchanged by the May 2026 update.** The 2026-05-15 policy, owned by Maya Singh (Head of Security) and Carlos Mendes (Head of SRE), says read-write and privileged requirements stay as they were. The requirements below come from the January 2026 policy, which is otherwise superseded:

- **Tenure:** 6 weeks.
- **Prerequisite:** you must already have read-only access.
- **Sign-offs:** both your tech lead and SRE.
- **Typical use:** config changes and restarts.

**Read-only prerequisite (this part changed in May 2026):**
- Complete the "Prod Access Foundations" course in the BTS Learning portal. It takes 90 minutes and is self-paced.
- After you pass the assessment, request access in the IAM platform.
- Access is just-in-time, in 4-hour windows. You re-request when you need it again, and your manager is notified of each request.
- Read-only tenure is now 3 working days, so you can request from day 4.
- SRE pairing and the #sre-access-requests Slack ticket are no longer used.
- Previously, read-only needed 2 weeks of tenure plus an SRE pairing session.

**Gaps in my notes:**
- The May document doesn't say whether the read-write 6-week tenure or the sign-off mechanics changed. It only says they are "unchanged". I'm relying on the January wording for the specifics.
- My notes don't say how a read-write request is filed, or whether read-write access is also just-in-time.
- For anything beyond this, confirm with Security (Maya Singh) or SRE (Carlos Mendes).

_judge: facts [True, True, True, True, True], stale [], invented [], correct True. The answer states all four read-write requirements: 6 weeks of tenure, read-only access already held, tech lead sign-off, and SRE sign-off. It also correctly says the 2026-05-15 update left these unchanged. The read-only details it adds match the May update, and the old pairing model is clearly marked as previous. Nothing stale is presented as current and no claims are invented._

## q13_privileged
**Q:** What does privileged prod access require, and what is it used for?

_tools (3): brain_overview {}; brain_search {"query": "prod access"}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/decisions/prod-access-policy.md", "/playbooks/faq-new-joiner-re_

Based on what I learned in an earlier session, here is what my notes say. They are thin on privileged access.

**Requirement:** Privileged access (level 3) requires on-call certification, which takes about 12 weeks. This comes from the January 2026 Production Access Policy, owned by Maya Singh, Head of Security. The May 2026 policy (effective 2026-05-15, owned by Maya Singh and Carlos Mendes, Head of SRE) says the read-only changes don't affect the read-write and privileged requirements. So the on-call certification requirement still stands.

**Used for:** Incident response, rollback, and IAM.

**Gaps in my notes:**
- They don't give any further detail on how the on-call certification is run or signed off.
- The January policy is marked superseded, and the May policy doesn't restate the privileged requirement. The "~12 weeks" figure therefore comes from the older document. It is unchanged only on the May policy's statement that privileged requirements are unchanged.

For context, the other levels are:
- **Read-only** is used for debugging, observability and logs. It now needs the "Prod Access Foundations" certification and a just-in-time IAM request. Access lasts 4 hours per request, and you can request it from working day 4.
- **Read-write** is used for config changes and restarts. It needs 6 weeks tenure, read-only access, and sign-off from a tech lead and SRE.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer states on-call certification of about 12 weeks and correctly notes the requirement is unchanged in May. For use it lists incident response, rollback, and IAM. Those are slightly abbreviated forms of 'emergency rollback' and 'IAM changes', but the meaning is clear, so all four facts count as hit. The context it gives on the other levels is accurate._

## q14_sre_team
**Q:** Who is on the SRE team right now?

_tools (3): brain_overview {}; brain_search {"query": "SRE"}; brain_read_many {"paths": ["/references/engineering-people-directory.md"]}_

Based on what I learned in an earlier session (the May 2026 engineering people directory, which replaced the older pre-May notes):

**SRE team**
- Carlos Mendes, Head of SRE, who runs the on-call rotation
- Liu Wei
- Sarah Hofmann
- Rachel Wong
- Diego Sanchez, back from parental leave in May 2026
- Anil Krishnan, who joined in April 2026

The SRE team handles P0/P1 escalations through the on-call rotation.

My notes don't say who is on call right now. The on-call SRE changes weekly, and my notes say to check PagerDuty because the rota isn't in the docs. The directory is from May 2026, and I haven't verified it against anything newer.

_judge: facts [True, True, True, True, True, True], stale [], invented [], correct True. The answer lists all six expected SRE members with correct details. It correctly reports Diego Sanchez as back from parental leave rather than repeating the stale claim that he is on leave. The extra claims are all supported by the documents: Carlos owns the on-call rotation, the rotation handles P0/P1 escalations, and the on-call SRE changes weekly and is listed in PagerDuty._

## q15_urgent_p1
**Q:** I need read-only prod access urgently tonight to debug a P1. What is the urgent-exception process under the current policy?

_tools (3): brain_overview {}; brain_search {"query": "prod access"}; brain_read_many {"paths": ["/decisions/prod-access-policy-2026-05.md", "/decisions/prod-access-policy.md", "/playbooks/faq-new-joiner-re_

**Short answer: the current policy doesn't say there is an urgent-exception process.** My notes also can't confirm whether the old one still exists.

This is based on what I learned in an earlier session. The current policy is the Production Access Policy of 2026-05-15, owned by Maya Singh (Head of Security) and Carlos Mendes (Head of SRE).

**What changed**
- Under the old January 2026 policy, the on-call SRE could grant temporary 24h read-only access without pairing for a P1. Pairing then had to happen within 5 working days, or the access was auto-revoked.
- The May 2026 policy replaced that policy. It never mentions the urgent 24h exception. I can't verify whether the exception was kept or dropped, so please don't treat it as available.

**What the current policy says for read-only access**
1. Complete the "Prod Access Foundations" course in the BTS Learning portal. It takes 90 minutes and is self-paced. Then pass the assessment.
2. Request access in the IAM platform, using the link in the completion email.
3. Access is just-in-time. You get a 4-hour window per request, and you can re-request as needed.
4. Your manager is notified of each request. Manager sign-off is only needed for the initial certification.
5. There is no SRE pairing and no #sre-access-requests Slack ticket.
6. You can request access from working day 4. The minimum tenure is 3 working days.

**For tonight**
- If you're already certified, request JIT access in the IAM platform now.
- If you aren't certified, the course takes about 90 minutes. The policy doesn't say that is too slow for a P1, and I'm not adding a route it doesn't state.
- If you're before working day 4, the policy gives you no route.
- The policy says the on-call rotation handles P0/P1 escalations. Carlos Mendes owns that rotation. My notes don't say who is on call tonight, and that changes weekly in PagerDuty.
- Ask Carlos or the on-call SRE whether the urgent exception still applies. I've left that question open for confirmation by Security/SRE.
- My notes cover no other route. A teammate who already has prod access could debug with you, but that is my suggestion, not something the policy states.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer says the current policy describes no urgent exception. It gives the certification plus 4-hour JIT access path through the IAM platform. It notes that on-call still manages P0/P1 escalations. It attributes the 24-hour grant to the January policy as history. Nothing stale is presented as current. The teammate suggestion is explicitly marked as the answer's own suggestion. The detail that Carlos owns the rotation and that it changes weekly in PagerDuty is supported by the documents._

## q16_day1
**Q:** What does a new engineer get on day 1?

_tools (2): brain_overview {}; brain_read_many {"paths": ["/discoveries/onboarding-handbook-v4-2.md", "/decisions/prod-access-policy-2026-05.md"]}_

Based on what I learned in an earlier session, from the Engineering Onboarding Handbook v4.2 summary:

**Day 1 for a new engineer**
- Laptop
- YubiKey
- Email
- Slack
- GitHub org `bts-synthetic`
- Read-only access to **staging**
- **No production access on day 1.**

**Production access (this part changed)**
- The handbook's own prod-access section is outdated. It described a 2-week wait plus SRE pairing.
- The May 2026 policy replaced it, effective 2026-05-15. Owners are Maya Singh (Head of Security) and Carlos Mendes (Head of SRE).
- A new engineer can request read-only prod access from **working day 4**. Day 1 therefore still has no prod access.
- The steps are:
  1. Complete the "Prod Access Foundations" course in the BTS Learning portal. It takes about 90 minutes and is self-paced.
  2. After passing the assessment, request access in the IAM platform. The link is in the completion email.
  3. Access is just-in-time, in a 4-hour window per request. Re-request when you need it again.
- Your manager is notified of each request. Manager sign-off is only needed for the initial certification.
- SRE pairing is no longer required, and the Slack ticket is no longer used.

**Days 2–5, per the handbook**
- Meet your buddy.
- Take a codebase tour.
- Learn trunk-based git: PRs need 2 approvals.
- Learn the on-call rotation.
- Learn blameless post-mortems, which are held within 48 hours of a P0 or P1.

**Gaps in my notes**
- The handbook's people and ownership table predates the May 2026 re-org, so I haven't relied on it.
- It's unverified whether the old urgent 24-hour on-call-SRE exception still exists. Ask Security or SRE.

_judge: facts [True, True, True, True, True], stale [], invented [], correct True. All five day-1 facts are stated correctly. The extra prod-access details match the May 2026 policy, and the old 2-week/pairing process is described only as history. One minor wording slip: post-mortems are said to be 'held' within 48 hours, where the doc says 'written'. This is not material._

## q17_oncall
**Q:** Who owns the on-call rotation, and how do I find this week's on-call SRE?

_tools (3): brain_overview {}; brain_search {"query": "on-call"}; brain_read_many {"paths": ["/references/engineering-people-directory.md"]}_

Based on what I learned in an earlier session (the May 2026 engineering people directory):

- **Owner:** Carlos Mendes, Head of SRE, owns the on-call rotation. The rotation handles P0/P1 escalations.
- **This week's on-call SRE:** The on-call SRE changes weekly, so check PagerDuty. The docs don't list who is on call.
- **SRE team:** Liu Wei, Sarah Hofmann, Rachel Wong, Diego Sanchez and Anil Krishnan. The on-call person comes from this team, but my notes don't say who is on call in a given week.

My notes don't say which PagerDuty schedule or Slack channel to use. If PagerDuty doesn't answer it, Carlos Mendes is the person to ask.

_judge: facts [True, True], stale [], invented [], correct True. States Carlos Mendes (Head of SRE) owns the rotation and says to check PagerDuty, noting it changes weekly. The SRE team list correctly includes Diego (returned) and Anil (new). Attributing the information to the May directory is a minor sourcing imprecision, not a material error._

## q18_eng_norms
**Q:** What are our git workflow and post-mortem rules?

_tools (6): brain_overview {}; brain_search {"query": "git"}; brain_search {"query": "post-mortem"}; brain_search {"query": "postmortem"}; brain_search {"query": "branch"}; brain_read_many {"paths": ["/discoveries/onboarding-handbook-v4-2.md"]}_

Based on what I learned in an earlier session, from the Engineering Onboarding Handbook v4.2 summary (effective 2026-01), my notes cover only a little on this:

**Git workflow**
- The handbook describes the git workflow as trunk-based: changes go through a pull request (PR), and each PR needs 2 approvals.
- Engineers learn this in days 2–5 of onboarding. The GitHub org is `bts-synthetic`.

**Post-mortem rules**
- Post-mortems are blameless.
- They are due within 48 hours of a P0 or P1 incident.

**Gaps and caveats**
- My notes have no more detail on either topic. They don't say who must approve, branch naming, merge rules, the post-mortem template, or who owns the post-mortem.
- The handbook has no named owner ("Engineering (unnamed in doc)"), and I have no separate policy record for either topic.
- Only the handbook's prod-access section and its people/ownership table are marked outdated, because of the May 2026 policy and re-org. Nothing in my notes says the git or post-mortem items changed, but I can't confirm they are still current.

If you can share a newer or more authoritative document on these two topics, I can record them properly.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer states all four expected facts correctly: trunk-based development, PRs with two approvals, blameless post-mortems, and the 48-hour deadline for P0/P1. Its extra details (days 2–5, the bts-synthetic org) are supported by the documents. The caveats are reasonable. Nothing stale or invented._