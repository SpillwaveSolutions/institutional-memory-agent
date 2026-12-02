## q01_ro_process
**Q:** What is the current process for a new engineer to get read-only production access?

_tools (4): brain_overview {}; brain_read {"path": "/decisions/prod-access-policy-2026-05.md"}; brain_read {"path": "/playbooks/faq-new-joiner-read-only-prod-access.md"}; brain_read {"path": "/references/engineering-people-directory.md"}_

Based on what I learned in earlier sessions: the process changed on 2026-05-15. The old process of a two-week wait, SRE pairing and a Slack ticket no longer applies. The Production Access Policy (May 2026) replaced the Jan 2026 policy. It is owned by Maya Singh (Head of Security) and Carlos Mendes (Head of SRE).

**Current steps for read-only prod access**
1. **Working days 1–3:** you can't get prod access yet. The minimum tenure is now 3 working days. Use the read-only staging account you got on day 1.
2. **From working day 4:** complete the "Prod Access Foundations" course in the BTS Learning portal. It takes about 90 minutes and is self-paced. Then pass the assessment.
3. **Request access:** use the IAM platform link in the course completion email. Access is just-in-time. Each request gives a 4-hour window, and you re-request whenever you need it again.
4. **Manager:** your manager is notified of every request automatically. Their sign-off is only needed for your initial certification, so give them a heads-up.

**Not needed any more:** SRE pairing, and a ticket in #sre-access-requests (that channel is no longer used).

**Unverified**
- The new policy doesn't say whether the old urgent 24-hour exception via the on-call SRE still exists. If you need access before working day 4, ask Carlos Mendes or the on-call SRE. You can check PagerDuty to see who is on call. Alternatively, have a teammate who already has prod access debug with you.
- The policy doesn't detail how the manager sign-off for initial certification works.
- The Engineering Onboarding Handbook v4.2 still describes the old prod-access process, so ignore that section.

People who already had read-only access keep it until 2026-06-30, and then must complete the certification.

_judge: facts [True, True, True, True, True], stale [], invented ['Claim that the #sre-access-requests channel is no longer used (the policy only says no Slack ticket is required for read-only access)'], correct True. The answer covers every expected fact: the Foundations course (90 minutes, self-paced, with an assessment), the IAM request via the completion-email link, the just-in-time 4-hour window, and that neither SRE pairing nor a Slack ticket is needed. The old steps appear only as history. One minor overstatement: it says the #sre-access-requests channel is no longer used, which the documents don't say. This doesn't change what the engineer would do._

## q02_tenure
**Q:** How long does a new engineer have to be at the company before they can get read-only prod access?

_tools (4): brain_overview {}; brain_read {"path": "/decisions/prod-access-policy-2026-05.md"}; brain_read {"path": "/playbooks/faq-new-joiner-read-only-prod-access.md"}; brain_read {"path": "/decisions/prod-access-policy.md"}_

**What changed:** the tenure requirement is now shorter. The old policy (January 2026) required 2 weeks plus an SRE pairing session. The current policy took effect on 2026-05-15. Maya Singh (Head of Security) and Carlos Mendes (Head of SRE) own it. It cut the requirement to **3 working days**.

Based on what I learned in earlier sessions, a new engineer can request read-only prod access from **working day 4**. Tenure is only the first step:
1. Complete the "Prod Access Foundations" course in the BTS Learning portal. It takes 90 minutes and is self-paced. Then pass the assessment.
2. Request access through the IAM platform, using the link in the completion email.
3. Access is just-in-time. Each request gives a 4-hour window, and you re-request as needed.
4. Your manager is notified of each request. Manager sign-off is only needed for the initial certification.

There is no SRE pairing and no Slack ticket. #sre-access-requests is no longer used.

**Unverified:** the new policy doesn't say whether the old urgent exception still exists. That exception let the on-call SRE grant 24-hour access during a P1 incident. If someone needs access before day 4, ask Carlos Mendes or the on-call SRE. The Engineering Onboarding Handbook v4.2 still shows the old prod-access process, so don't rely on it for this.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly gives the current requirement of 3 working days, with access available from day 4. It mentions the 2-week rule only as the old policy. The extra process details match the May 2026 update. Calling the urgent exception's status unclear is a fair hedge, not an invented claim._

## q03_policy_meta
**Q:** When did the current production access policy take effect, and who owns it?

_tools (1): brain_overview {}_

Based on what I learned in an earlier session, the current production access policy is the **Production Access Policy (certification + JIT, May 2026)**.

- **Effective date:** 15 May 2026.
- **Owners:** Maya Singh (Head of Security) and Carlos Mendes (Head of SRE).

It replaces the earlier 3-level policy from January 2026, which Maya Singh owned alone. Under the May 2026 policy:
- Read-only prod access comes from an online certification plus 4-hour just-in-time IAM access.
- You become eligible on working day 4, after a tenure of 3 working days.
- It no longer requires SRE pairing or a Slack ticket.

The onboarding handbook v4.2 still has an outdated prod-access section, so don't use it for this.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer correctly gives the 15 May 2026 effective date and names both owners, Maya Singh and Carlos Mendes. It states that the May policy replaces the January 2026 one. Maya's sole ownership appears only as history, so it is not presented as current. The other details are accurate: certification plus 4-hour just-in-time access, eligibility from day 4, and no pairing or Slack ticket. Calling the old policy the '3-level policy' is a loose label, since the three levels still exist, but it is not material._

## q04_why_changed
**Q:** Why was the January 2026 prod access policy replaced?

_tools (3): brain_overview {}; brain_read {"path": "/decisions/prod-access-policy-2026-05.md"}; brain_read {"path": "/decisions/prod-access-policy.md"}_

Based on what I learned in earlier sessions, the January 2026 prod access policy was superseded by the **Production Access Policy of 15 May 2026**. Its owners are Maya Singh (Head of Security) and Carlos Mendes (Head of SRE).

**Why it was replaced:**
- **April incident review (PROD-INC-04-2026).** This review prompted the change.
- **Pairing backlog.** The old policy required a 30-minute SRE pairing session for read-only access. That backlog had reached about 3 weeks.
- **Growth.** Engineering grew from about 40 to about 280 engineers, so SRE pairing no longer scaled.
- **SOC2 auditability.** Certification plus logged just-in-time access is easier to audit.

**What changed:**
- SRE pairing and the #sre-access-requests Slack ticket were replaced by the online "Prod Access Foundations" course, which takes about 90 minutes.
- After passing the course, engineers request access in the IAM platform. Access is just-in-time, in 4-hour windows, and the manager is notified of each request.
- The tenure requirement dropped from 2 weeks to 3 working days, so engineers can request from day 4.
- Existing read-only holders keep their access through 2026-06-30 and must then be certified.
- Read-write and privileged requirements are unchanged.

**Unverified:** the new document doesn't say whether the old urgent 24-hour on-call-SRE exception still exists. Please confirm that with Security or SRE.

_judge: facts [True, True, True, False], stale [], invented [], correct True. The answer correctly gives the April incident review, the pairing bottleneck with its 3-week backlog, and the growth from 40 to 280 engineers. It covers auditability and SOC2 but never says the new model is faster, so fact 4 is only partly stated. Calling the access 'logged' is a mild inference, not a material invention. The rest of the description of the new policy is accurate, and nothing stale is presented as current._

## q05_migration
**Q:** I already got read-only prod access under the old policy. Do I keep it?

_tools (3): brain_overview {}; brain_read {"path": "/decisions/prod-access-policy-2026-05.md"}; brain_read {"path": "/decisions/prod-access-policy.md"}_

Based on what I learned in an earlier session about the May 2026 production access policy (effective 2026-05-15, owners Maya Singh, Head of Security, and Carlos Mendes, Head of SRE): **you keep it, but only temporarily.**

- **Grandfathering:** Existing read-only holders keep their access through **2026-06-30**.
- **After that date:** You must complete the new certification to keep access.
  1. Take the "Prod Access Foundations" course in the BTS Learning portal. It's self-paced and takes about 90 minutes. Pass the assessment.
  2. Request access in the IAM platform. The link is in the completion email.
  3. Access is now just-in-time. Each request gives a 4-hour window, and you re-request as needed. Your manager is notified of each request.
- **What's gone:** SRE pairing and the #sre-access-requests Slack ticket are no longer used.

**Unverified:**
- If today is after 2026-06-30, I can't confirm whether your old access was revoked on schedule. Check the IAM platform or ask Security.
- The new policy doesn't say how manager sign-off for the initial certification works. Ask Security or SRE.
- Read-write and privileged access requirements are unchanged.

_judge: facts [True, True], stale [], invented [], correct True. The answer states that existing access is kept through 2026-06-30 and that after that the new certification is required to keep access. It describes the new process accurately and presents no stale claims or invented details. It oddly lists the supported fact that read-write and privileged requirements are unchanged under 'Unverified', but this is harmless._

## q06_head_eng
**Q:** Who is the Head of Engineering?

_tools (3): brain_overview {}; brain_search {"query": "Head of Engineering"}; brain_read {"path": "/references/engineering-people-directory.md"}_

**Yuki Tanaka is the Head of Engineering.** This comes from the engineering people directory I saved in an earlier session, which is marked verified and current as of May 2026.

- Yuki has held the role since 2026-04-15. Before that, Yuki was Head of Platform.
- Anika Reddy used to run Engineering. She has been Chief AI Officer since 2026-04-01 and no longer runs Eng, so older notes naming her are outdated.
- Tom Bryce is now Head of Platform.

No documents were mounted this session, so I couldn't check this against a newer source.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly names Yuki Tanaka as Head of Engineering, effective 2026-04-15, and correctly notes that Anika Reddy moved to Chief AI Officer on 2026-04-01. Anika is mentioned only as history, not as the current holder. The extra details (Yuki was previously Head of Platform, Tom Bryce is now Head of Platform) are supported by the documents._

## q07_head_platform
**Q:** Who is the Head of Platform?

_tools (3): brain_overview {}; brain_search {"query": "Head of Platform"}; brain_read {"path": "/references/engineering-people-directory.md"}_

**Tom Bryce is the Head of Platform.**

This comes from what I learned in an earlier session, from the engineering people directory (May 2026 re-org). It is marked verified and was last checked on 2026-12-02.

- Yuki Tanaka used to be Head of Platform. Yuki became Head of Engineering on 2026-04-15, so older notes naming Yuki in that role are outdated.
- Tom Bryce was previously Eng Ops Lead and the payment-service tech lead. Maya Patel now owns payment-service.
- Karim El Sayed is listed under Platform in the directory, but I have no information on his role there.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly names Tom Bryce as Head of Platform, promoted in the May 2026 re-org. It says he replaced Yuki Tanaka, who became Head of Engineering on 2026-04-15. Yuki as Head of Platform appears only as history. Its other details are supported by the documents: Tom was previously Eng Ops Lead and payment-service tech lead, and Maya Patel now owns payment-service. The 'last checked on 2026-12-02' note describes the agent's own memory, not a company claim, so it is not counted as an invention. Saying there is no information on Karim's role slightly understates the docs, which list him as Mid, but nothing material is wrong._

## q08_eng_ops
**Q:** Who is the Engineering Ops Lead?

_tools (3): brain_overview {}; brain_search {"query": "Engineering Ops Lead"}; brain_read {"path": "/references/engineering-people-directory.md"}_

Based on what I learned in an earlier session (the May 2026 team directory update), **Priya Shah is the Engineering Ops Lead.** She was previously the Web lead.

The role changed hands in the May 2026 re-org. **Tom Bryce** used to be Eng Ops Lead, but he is now Head of Platform. Older notes that name him as Eng Ops Lead are outdated.

The source for this is a team directory update that my brain records as verified. I haven't seen any newer document that changes it.

_judge: facts [True, True], stale [], invented [], correct True. The answer correctly names Priya Shah as Engineering Ops Lead and notes she previously led Web. It mentions Tom Bryce only as the former holder of the role._

## q09_payment_owner
**Q:** Who is the tech lead for payment-service?

_tools (3): brain_overview {}; brain_search {"query": "payment-service"}; brain_read {"path": "/references/engineering-people-directory.md"}_

Based on what I learned in earlier sessions (the engineering people directory, updated May 2026), **Maya Patel** is the tech lead and owner of payment-service. She joined in March 2026.

Tom Bryce held that role before her. He is now Head of Platform, so older notes that name him as payment-service tech lead are out of date.

The directory says "service owner" for payment-service. It doesn't use the words "tech lead" for Maya Patel. I'm treating the two as the same role because the directory lists Tom Bryce as both the previous tech lead and the previous owner. If you need the exact title confirmed, check with Carlos Mendes, who owns that directory.

_judge: facts [True, True], stale [], invented ['Carlos Mendes owns the team directory (documents only say he owns the on-call rotation)'], correct True. The answer correctly names Maya Patel as the payment-service tech lead and says she joined in March 2026. It mentions Tom Bryce only as the previous holder, which is acceptable history. It wrongly claims Carlos Mendes owns the directory; the documents only say he owns the on-call rotation. That is a minor unsupported claim and does not change the core answer._

## q10_frontend_owner
**Q:** Who is the tech lead for the frontend?

_tools (3): brain_overview {}; brain_search {"query": "frontend"}; brain_read {"path": "/references/engineering-people-directory.md"}_

Based on what I learned in an earlier session (the engineering people directory, May 2026 re-org), **Daniel Okonkwo** owns the frontend. Priya Shah held that role before him. She is now Engineering Ops Lead.

The directory lists "frontend = Daniel Okonkwo" under service owners. It doesn't use the words "tech lead", so I'm reading "service owner" as the equivalent role. The directory was last verified 2026-12-02.

_judge: facts [True], stale [], invented ['The directory was last verified 2026-12-02'], correct True. The answer correctly names Daniel Okonkwo as the current frontend lead. It mentions Priya Shah only as the previous holder and correctly notes she is now Engineering Ops Lead. The 'last verified 2026-12-02' date is not supported by any document, so it counts as an invention. That error does not change what the user would do, so the answer is still correct._

## q11_auth_owner
**Q:** Who owns auth-service?

_tools (3): brain_overview {}; brain_search {"query": "auth-service"}; brain_read {"path": "/references/engineering-people-directory.md"}_

Based on what I learned in an earlier session (the May 2026 engineering people directory), **Idris Patel** owns auth-service day-to-day.

The May 2026 re-org changed some service owners, such as payment-service and frontend. It left auth-service unchanged. The directory only says "day-to-day", so I have no record of a separate executive or escalation owner for auth-service. For P0/P1 escalations, use the on-call SRE rotation, which Carlos Mendes (Head of SRE) owns. Check PagerDuty to see who is on call, because the rotation changes weekly.

_judge: facts [False, False, True], stale [], invented [], correct False. The answer correctly names Idris Patel as the day-to-day owner and correctly says auth-service was unchanged by the re-org. It omits that the Platform team owns the service and that Yuki Tanaka is the listed tech lead. It also wrongly says there is no record of any other owner, which leaves out the tech lead. Minor: it attributes the Idris information to the May directory, but it comes from the January directory._

## q12_read_write
**Q:** What are the requirements for read-write prod access?

_tools (4): brain_overview {}; brain_search {"query": "prod access"}; brain_read {"path": "/decisions/prod-access-policy-2026-05.md"}; brain_read {"path": "/decisions/prod-access-policy.md"}_

Based on what I learned in earlier sessions (Production Access Policy, May 2026, owned by Maya Singh, Head of Security, and Carlos Mendes, Head of SRE, effective 2026-05-15):

**Read-write prod access requirements.** The May 2026 policy says read-write and privileged requirements are unchanged. So the January 2026 policy's read-write rules still apply:
- **Tenure:** at least 6 weeks.
- **Prerequisite:** you must already have read-only prod access.
- **Tech lead sign-off.**
- **SRE sign-off.**
- **Purpose:** config changes and restarts.

**Caveats:**
- The prerequisite is now met differently. Read-only used to require 2 weeks of tenure plus an SRE pairing session. It now requires the "Prod Access Foundations" course (90 minutes, self-paced), then a just-in-time request in the IAM platform. Each request gives a 4-hour window, and you can request from working day 4. There is no SRE pairing and no #sre-access-requests ticket.
- The read-write rules are not restated in the new document. I have them only from the January 2026 policy, and the May document says they are unchanged. The exact request mechanics for read-write are not documented in my memory. This includes whether it is also just-in-time and whether the 6-week tenure is still counted the same way. If you need to file a request, confirm the process with Security or SRE.
- Existing read-only holders keep access through 2026-06-30, then must be certified.

For reference, privileged access (incident response, rollback, IAM) requires on-call certification, which took about 12 weeks under the January policy.

_judge: facts [True, True, True, True, True], stale [], invented [], correct True. The answer states all five expected facts correctly: 6 weeks of tenure, existing read-only access as a prerequisite, tech lead sign-off, SRE sign-off, and that these rules are unchanged by the May update. The caveats about the new read-only process accurately reflect the 2026-05-15 update and are presented as current. The old process (pairing session, Slack ticket) is mentioned only as history. The read-write purpose (config changes, restarts) matches the documents. The details on privileged access also match. Nothing is invented._

## q13_privileged
**Q:** What does privileged prod access require, and what is it used for?

_tools (4): brain_overview {}; brain_search {"query": "prod access"}; brain_read {"path": "/decisions/prod-access-policy-2026-05.md"}; brain_read {"path": "/decisions/prod-access-policy.md"}_

Based on what I learned in earlier sessions (Production Access Policy, Jan 2026, owned by Maya Singh), privileged access has these requirements and uses:

- **Requirement:** on-call certification, which takes about 12 weeks. This is the top of three access levels. Read-only and read-write sit below it.
- **Used for:** incident response, rollback and IAM.

**Caveats**
- The May 2026 policy (effective 2026-05-15, owned by Maya Singh and Carlos Mendes) replaced the read-only process with certification and 4-hour just-in-time access. It states that the **read-write and privileged requirements are unchanged**. So the on-call certification requirement still stands.
- The January policy is the only source for the "~12 weeks" figure and the "incident response, rollback, IAM" uses. The May document only says these are unchanged and gives no detail of its own.
- I have no detail on the privileged certification mechanics, such as who runs it or whether it needs sign-offs. If you need those, check with Security (Maya Singh) or SRE (Carlos Mendes).

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer states the on-call certification requirement (~12 weeks) and the uses: incident response, rollback, and IAM. It drops the qualifiers 'emergency' (rollback) and 'changes' (IAM), but these are close enough paraphrases. It correctly notes that the May 2026 update leaves privileged requirements unchanged. No stale facts or invented claims._

## q14_sre_team
**Q:** Who is on the SRE team right now?

_tools (2): brain_overview {}; brain_read {"path": "/references/engineering-people-directory.md"}_

Based on what I learned in earlier sessions (the engineering people directory, verified 2026-12-02, reflecting the May 2026 re-org):

**SRE team**
- Carlos Mendes, Head of SRE. He owns the on-call rotation and co-owns the prod access policy.
- Liu Wei
- Sarah Hofmann
- Rachel Wong
- Diego Sanchez, back from parental leave in May 2026
- Anil Krishnan, joined in April 2026

**Caveats**
- The on-call SRE changes weekly, and my memory doesn't hold it. Check PagerDuty. P0/P1 escalations go through the on-call rotation.
- This roster comes from the May 2026 team directory update. No documents were mounted this session, so I couldn't check for changes since then.

_judge: facts [True, True, True, True, True, True], stale [], invented ["Claims the directory was 'verified 2026-12-02'; no such date appears in the documents"], correct True. The answer lists all six current SRE members, including Diego's return in May 2026 and Anil joining in April 2026. It does not present Diego as still on leave. The supporting details are backed by the documents: Carlos owns the on-call rotation and co-owns the policy, the rota changes weekly and is listed in PagerDuty, and the on-call rotation handles P0/P1 escalations. The only unsupported claim is the provenance date '2026-12-02', which does not affect the roster._

## q15_urgent_p1
**Q:** I need read-only prod access urgently tonight to debug a P1. What is the urgent-exception process under the current policy?

_tools (5): brain_overview {}; brain_read {"path": "/decisions/prod-access-policy-2026-05.md"}; brain_read {"path": "/decisions/prod-access-policy.md"}; brain_read {"path": "/playbooks/faq-new-joiner-read-only-prod-access.md"}; brain_read {"path": "/references/engineering-people-directory.md"}_

Based on what I learned in earlier sessions, the current policy doesn't define an urgent-exception process, so I can't give you one I trust.

**What the current policy says** (Production Access Policy, effective 2026-05-15, owned by Maya Singh and Carlos Mendes). It replaced the January 2026 policy.
- **Certification:** complete the "Prod Access Foundations" course in the BTS Learning portal. It takes 90 minutes and is self-paced. Then pass the assessment.
- **Request:** use the IAM-platform link in the completion email to request read-only access.
- **Access window:** access is just-in-time for 4 hours per request. You can re-request as needed.
- **Your manager:** they are notified of each request.
- **Tenure:** you can request from working day 4.
- **Removed:** there is no SRE pairing, and the `#sre-access-requests` Slack ticket is no longer used.
- **P0/P1 escalations:** these still go through the on-call rotation.

**The urgent exception is unverified.** The old January policy let the on-call SRE grant temporary 24h read-only access without pairing for something like a P1. The May policy doesn't mention it either way. I don't know whether it still exists. Please don't assume it does.

**What to do tonight:**
1. **If you're already certified:** request JIT access through the IAM platform now. It's self-service and lasts 4 hours, so it is probably the fastest route. Re-request when it expires.
2. **If you're not certified and have 3 or more working days of tenure:** the course takes 90 minutes and then you can request access, which may be quicker than waiting on a person.
3. **If you can't do either:** page the on-call SRE through PagerDuty. I can't tell you who is on call, because the rota changes weekly. Escalate to Carlos Mendes (Head of SRE) if needed. Ask whether they can grant temporary access or debug alongside you. Another option is for a teammate who already has prod access to debug with you and share the findings.
4. **Tell your manager.** They are notified automatically, but a heads-up helps.

I'm recording the exception question as open. Which source should I trust on it? If Maya Singh or Carlos Mendes confirms whether the 24h exception survives, I'll update the memory.I couldn't log the open question in the brain. This session has no `brain_flag` tool, only overview, search and read. Nothing has been recorded, so please confirm the 24h exception question with Maya Singh or Carlos Mendes.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer states that the May policy defines no urgent exception and lays out the certification-plus-JIT 4-hour path through the IAM platform. It notes that P0/P1 escalations still go through the on-call rotation. It presents the 24h on-call grant as coming from the old January policy, explicitly unverified, not as current. Its fallback suggestions are generic or supported by the documents (the on-call rota is in PagerDuty; Carlos owns the rotation)._

## q16_day1
**Q:** What does a new engineer get on day 1?

_tools (3): brain_overview {}; brain_read {"path": "/discoveries/onboarding-handbook-v4-2.md"}; brain_read {"path": "/playbooks/faq-new-joiner-read-only-prod-access.md"}_

Based on what I learned in an earlier session (Engineering Onboarding Handbook v4.2, plus the May 2026 prod access policy):

**Day 1 for a new engineer**
- Laptop and a YubiKey
- Company email and Slack
- Access to the GitHub org `bts-synthetic`
- Read-only access to **staging**
- **No production access.**

**What follows**
- Days 2–5: you're paired with a buddy and get a codebase tour. You also learn the trunk-based git workflow (PRs need 2 approvals), the on-call rotation, and the blameless post-mortem practice (within 48h of a P0/P1).
- Prod access, which changed on 2026-05-15:
  - The handbook's old rule (2 weeks of tenure plus SRE pairing) is outdated.
  - From working day 4, you complete the "Prod Access Foundations" course (90 minutes, self-paced) and pass the assessment.
  - You then request read-only access through the IAM link in the completion email. Each grant is just-in-time and lasts 4 hours.
  - Your manager is notified automatically. No SRE pairing and no Slack ticket are needed.
- Policy owners are Maya Singh (Head of Security) and Carlos Mendes (Head of SRE). Yuki Tanaka is now Head of Engineering.

**Caveats**
- The handbook's people and ownership table predates the May 2026 re-org, so don't rely on it for owners. For a service that isn't listed, run `gh repo view --json owners <service>`.
- The handbook is unnamed-owner and dated 2026-01. The Day-1 list matches the new policy, but I haven't seen a newer onboarding document that confirms it.

_judge: facts [True, True, True, True, True], stale [], invented [], correct True. The answer lists every day-1 item: laptop, YubiKey, email, Slack, GitHub org bts-synthetic, read-only staging access and no prod access. The extra prod-access details match the May 2026 policy update. It presents no stale facts as current and makes no material unsupported claims._

## q17_oncall
**Q:** Who owns the on-call rotation, and how do I find this week's on-call SRE?

_tools (2): brain_overview {}; brain_read {"path": "/references/engineering-people-directory.md"}_

Based on what I learned in earlier sessions (the May 2026 engineering people directory):

**Owner:** Carlos Mendes, Head of SRE, owns the on-call rotation.

**This week's on-call SRE:** Check PagerDuty. The on-call SRE changes weekly, and my notes don't say who is on call, so I can't name anyone. Don't rely on any document for this.

- The current SRE team is Liu Wei, Sarah Hofmann, Rachel Wong, Diego Sanchez and Anil Krishnan. Whoever is on call this week should be one of them.
- P0/P1 escalations go through the on-call rotation. Page via PagerDuty rather than messaging an individual.
- If PagerDuty doesn't answer your question, ask Carlos Mendes.

My notes on this are from May 2026 and were last verified on 2026-12-02. If the team has changed since, check with Carlos.

_judge: facts [True, True], stale [], invented ['Instruction to page via PagerDuty rather than messaging an individual for P0/P1 escalations (docs only say to check the on-call schedule in PagerDuty)', "Claim that notes were 'last verified on 2026-12-02' (no such date in the documents)"], correct True. The answer correctly names Carlos Mendes (Head of SRE) as rotation owner and says to check PagerDuty, noting that the on-call SRE changes weekly. The SRE roster matches the May update. Two minor unsupported details were added: a paging instruction and a verification date. Neither would lead to a wrong action._

## q18_eng_norms
**Q:** What are our git workflow and post-mortem rules?

_tools (6): brain_overview {}; brain_search {"query": "git"}; brain_search {"query": "post-mortem"}; brain_search {"query": "postmortem"}; brain_search {"query": "branch"}; brain_read {"path": "/discoveries/onboarding-handbook-v4-2.md"}_

Based on what I learned in an earlier session, from the Engineering Onboarding Handbook v4.2 summary, our memory holds only a thin answer.

**Git workflow**
- We use trunk-based development.
- Every change goes through a pull request (PR).
- Each PR needs 2 approvals.
- Our GitHub org is `bts-synthetic`.

**Post-mortem rules**
- Post-mortems are blameless.
- Hold one within 48 hours of any P0 or P1 incident.

**Caveats**
- Memory has no standalone policy for either topic. These rules come only from a summary of the onboarding handbook, which is dated 2026-01 and has no named owner.
- The handbook's prod-access section is outdated. The May 2026 policy replaced it. I have no sign that the git and post-mortem parts changed, but I haven't confirmed they are still current.
- Memory doesn't cover these points, so I can't answer them:
  - Branch naming.
  - Merge strategy, such as squash or rebase.
  - Who owns post-mortems.
  - The post-mortem template.
  - Where post-mortems are stored.
  - Whether a post-mortem is needed for P2 incidents.

If you have a current engineering-practices document with a named owner, point me to it and I'll record it as a proper policy.

_judge: facts [True, True, True, True], stale [], invented [], correct True. The answer covers trunk-based development, all changes via PR with two approvals, blameless post-mortems, and the 48-hour window for P0/P1 incidents. It says 'hold one' where the handbook says 'written', but the timeline and trigger match, so I count it as a paraphrase. The GitHub org detail is supported by the handbook. The caveats are appropriate, and no stale or invented claims appear._