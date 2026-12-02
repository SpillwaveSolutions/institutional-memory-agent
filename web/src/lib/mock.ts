import "server-only";

/**
 * Offline demo mode (RECALL_MOCK=1): replays a scripted session 2 through the same
 * event mapper the live path uses. For UI work and as a demo fallback, never a substitute
 * for a real run.
 */
export const MOCK = process.env.RECALL_MOCK === "1";

const MEM = "/mnt/memory/institutional-memory";
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const ANSWER = `**The prod access policy changed on 2026-05-15.** Last session I told you about a 2-week wait and an SRE pairing session. That process no longer applies.

Based on what I learned in our earlier session, and the new policy, here is the current path:

1. Complete the **Prod Access Foundations** course (90 min) and its assessment.
2. Request access in the **IAM platform** using the link in your completion email.
3. Access is **just-in-time**, in 4-hour windows. You are eligible from **day 4** (3 working days of tenure).

**Tomorrow is too soon for the standard path.** If the issue is a P0 or P1 incident, escalate through the on-call SRE (PagerDuty), which is unchanged.

**People:** Maya Singh (Security) and Carlos Mendes (SRE) own the policy. Your manager is notified per request and signs off only on the initial certification.`;

type E = Record<string, unknown> & { type: string };

export async function* mockEvents(): AsyncGenerator<E> {
  let n = 0;
  const id = () => `mock_evt_${++n}`;
  const tool = (name: string, input: Record<string, unknown>, output: string) => {
    const tid = id();
    return [
      { type: "agent.tool_use", id: tid, name, input, processed_at: "" },
      { type: "agent.tool_result", id: id(), tool_use_id: tid, content: [{ type: "text", text: output }], processed_at: "" },
    ] as E[];
  };
  const steps: E[][] = [
    tool("bash", { command: `ls -R ${MEM}` }, "policies/prod-access.md\npeople/directory.md\nfaq/prod-access.md"),
    tool("read", { file_path: `${MEM}/policies/prod-access.md` }, "Source: access-policy.md\nEffective: 2026-01\n2 weeks tenure + 30-min SRE pairing"),
    tool("read", { file_path: "/workspace/docs/round2/policy-update-2026-05-15.md" }, "Prod Access Policy v2, effective 2026-05-15..."),
    tool("read", { file_path: "/workspace/docs/round2/team-directory-update.md" }, "May 2026 re-org..."),
    tool("edit", { file_path: `${MEM}/policies/prod-access.md` }, "Updated."),
    tool("edit", { file_path: `${MEM}/people/directory.md` }, "Updated."),
    tool("edit", { file_path: `${MEM}/faq/prod-access.md` }, "Updated."),
  ];
  yield { type: "session.status_running", id: id() };
  for (const s of steps) {
    yield { type: "agent.thinking", id: id() };
    await sleep(500);
    for (const e of s) {
      yield e;
      await sleep(350);
    }
  }
  const mid = id();
  yield { type: "event_start", event: { id: mid, type: "agent.message" } };
  for (const word of ANSWER.split(/(?<=\s)/)) {
    yield { type: "event_delta", event_id: mid, delta: { type: "content_delta", content: { type: "text", text: word } } };
    await sleep(18);
  }
  yield { type: "agent.message", id: mid, content: [{ type: "text", text: ANSWER }], processed_at: "" };
  yield { type: "span.model_request_end", id: id() };
  yield { type: "session.status_idle", id: id(), stop_reason: { type: "end_turn" } };
}

export const mockMemory = {
  files: [
    { id: "m1", path: "/faq/prod-access.md", content: "Q: How do I get read-only prod access?\nA: Foundations course, then IAM request; JIT 4h windows from day 4.", updatedAt: "", versions: 2 },
    { id: "m2", path: "/people/directory.md", content: "Head of Eng: Yuki Tanaka (May 2026 re-org)\nHead of Platform: Tom Bryce\nEng Ops Lead: Priya Shah\nHead of SRE: Carlos Mendes\nSecurity: Maya Singh", updatedAt: "", versions: 2 },
    { id: "m3", path: "/policies/prod-access.md", content: "", updatedAt: "", versions: 2 },
  ],
  changes: [
    {
      memoryId: "m3",
      path: "/policies/prod-access.md",
      operation: "modified",
      before: "# Prod access\nSource: access-policy.md\nEffective date: 2026-01\nOwner: Maya Singh (Security)\n\n- Tenure: 2 weeks\n- 30-min SRE pairing session\n- Request in #sre-access-requests, tag manager + SRE on rota\n- Urgent P1: on-call SRE grants 24h temp access",
      after: "# Prod access\nSource: policy-update-2026-05-15.md\nEffective date: 2026-05-15\nOwner: Maya Singh (Security), Carlos Mendes (SRE)\n\n- Tenure: 3 working days (from day 4)\n- Prod Access Foundations course (90 min) + assessment\n- Request in IAM platform via completion email link\n- Just-in-time access, 4-hour windows\n- Urgent P0/P1: on-call SRE escalation (unchanged)\n- Old access lapses after 2026-06-30 without certification\n\nPreviously: 2 weeks + SRE pairing + Slack ticket (superseded 2026-05-15)",
      at: "",
    },
    {
      memoryId: "m2",
      path: "/people/directory.md",
      operation: "modified",
      before: "Head of Eng: Anika Reddy\nEng Ops Lead: Tom Bryce\nHead of SRE: Carlos Mendes\nSecurity: Maya Singh",
      after: "Head of Eng: Yuki Tanaka (May 2026 re-org)\nHead of Platform: Tom Bryce\nEng Ops Lead: Priya Shah\nHead of SRE: Carlos Mendes\nSecurity: Maya Singh\n\nPreviously: Anika Reddy was Head of Eng; Tom Bryce was Eng Ops Lead",
      at: "",
    },
  ],
  versionCount: 7,
};
mockMemory.files[2].content = mockMemory.changes[0].after;
