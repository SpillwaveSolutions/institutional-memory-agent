import { readUIMessageStream, type UIMessageChunk } from "ai";
import type { BetaManagedAgentsSessionEvent } from "@anthropic-ai/sdk/resources/beta/sessions/events";
import { safe } from "@/lib/route";
import { anthropic } from "@/lib/anthropic";
import { EventMapper } from "@/lib/bridge";
import { unframePrompt } from "@/lib/docs";
import { toUsageInfo } from "@/lib/usage";
import type { AgentUIMessage } from "@/lib/agent-types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function toAssistantMessage(chunks: UIMessageChunk[], id: string) {
  const stream = new ReadableStream<UIMessageChunk>({
    start(c) {
      c.enqueue({ type: "start", messageId: id });
      for (const ch of chunks) c.enqueue(ch);
      c.enqueue({ type: "finish" });
      c.close();
    },
  });
  let last: AgentUIMessage | undefined;
  for await (const m of readUIMessageStream<AgentUIMessage>({ stream: stream as never })) last = m;
  return last;
}

/** Rebuilds the chat transcript from the session's event log (no database). */
export const GET = safe(async function getHandler(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  if (!/^[A-Za-z0-9_-]+$/.test(id)) return Response.json({ error: "Bad id" }, { status: 400 });

  const [session, events] = await Promise.all([
    anthropic.beta.sessions.retrieve(id),
    (async () => {
      const all: BetaManagedAgentsSessionEvent[] = [];
      for await (const e of anthropic.beta.sessions.events.list(id, { order: "asc", limit: 1000 } as never)) all.push(e);
      return all;
    })(),
  ]);

  const messages: AgentUIMessage[] = [];
  let chunks: UIMessageChunk[] = [];
  let turn = 0;
  const flush = async () => {
    if (!chunks.length) return;
    const m = await toAssistantMessage(chunks, `a-${id}-${turn}`);
    if (m) messages.push(m);
    chunks = [];
  };
  let mapper = new EventMapper({ write: (c) => chunks.push(c as UIMessageChunk) }, { live: false });

  for (const e of events) {
    if (e.type === "user.message") {
      mapper.closeOpen();
      await flush();
      turn++;
      const text = e.content.map((b) => ("text" in b ? b.text : "")).join("");
      messages.push({ id: `u-${e.id}`, role: "user", parts: [{ type: "text", text: unframePrompt(text) }] });
      mapper = new EventMapper({ write: (c) => chunks.push(c as UIMessageChunk) }, { live: false });
      continue;
    }
    mapper.handle(e);
  }
  mapper.closeOpen();
  await flush();

  const created = new Date(session.created_at).getTime();
  const updated = new Date(session.updated_at).getTime();
  return Response.json({
    session: {
      id: session.id,
      title: session.title,
      status: session.status,
      round: (session.metadata?.round as string | undefined) ?? null,
      usage: toUsageInfo(session.usage, Math.max(0, (updated - created) / 1000)),
    },
    messages,
  });
});
