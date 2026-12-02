import { createUIMessageStream, createUIMessageStreamResponse } from "ai";
import { z } from "zod";
import { anthropic, ids } from "@/lib/anthropic";
import { EventMapper } from "@/lib/bridge";
import { BRAIN, TENANT, brainCommit, brainIds, brainTool } from "@/lib/brain";
import { framePrompt, MEMORY_INSTRUCTIONS, roundResources } from "@/lib/docs";
import { toUsageInfo } from "@/lib/usage";
import { MOCK, mockEvents } from "@/lib/mock";
import { ROUNDS, type AgentUIMessage, type RoundId } from "@/lib/agent-types";

export const runtime = "nodejs";
export const maxDuration = 300;

const Body = z.object({
  text: z.string().min(1).max(4000),
  sessionId: z.string().regex(/^[A-Za-z0-9_-]+$/).nullish(),
  round: z.enum(Object.keys(ROUNDS) as [RoundId, ...RoundId[]]).nullish(),
});

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json());
  if (!parsed.success) return Response.json({ error: "Bad request" }, { status: 400 });
  const { text } = parsed.data;
  const round = parsed.data.round ?? null;
  let sessionId = parsed.data.sessionId ?? null;

  const stream = createUIMessageStream<AgentUIMessage>({
    onError: (err) => (err instanceof Error ? err.message : "Something went wrong"),
    execute: async ({ writer }) => {
      const started = performance.now();
      writer.write({ type: "start" });

      const isNew = !sessionId;
      if (MOCK) {
        sessionId = sessionId ?? "mock_session";
        writer.write({ type: "data-session", id: "session", data: { sessionId, round, created: isNew } });
        const mapper = new EventMapper(writer, { live: true });
        for await (const e of mockEvents()) if (mapper.handle(e as never)) break;
        writer.write({ type: "data-usage", id: "usage", data: { inputTokens: 61840, outputTokens: 2130, cacheReadTokens: 41200, costUsd: 0.18, activeSeconds: 41, wallSeconds: (performance.now() - started) / 1000 } });
        writer.write({ type: "finish" });
        return;
      }
      if (!sessionId) {
        writer.write({ type: "data-status", data: { label: round ? "Uploading documents" : "Starting session", at: Date.now() }, transient: true });
        const docs = round ? await roundResources(round) : [];
        const title = `${round ? ROUNDS[round].label : "Memory only"} · ${text.slice(0, 60)}`;
        const session = BRAIN
          ? // Second brain: no memory store resource; memory is the brain_* custom tools.
            await anthropic.beta.sessions.create({
              agent: brainIds().agentId,
              environment_id: brainIds().environmentId,
              title: `[second brain:${TENANT}] ${title}`,
              metadata: { source: "web", round: round ?? "none", memory_backend: "second_brain_pkc", tenant: TENANT },
              resources: docs,
            })
          : await anthropic.beta.sessions.create({
              agent: ids.agentId,
              environment_id: ids.environmentId,
              title,
              metadata: { source: "web", round: round ?? "none" },
              resources: [
                {
                  type: "memory_store",
                  memory_store_id: ids.memoryStoreId,
                  access: "read_write",
                  instructions: MEMORY_INSTRUCTIONS[round ?? "none"],
                },
                ...docs,
              ],
            });
        sessionId = session.id;
      }
      const sid = sessionId;
      writer.write({ type: "data-session", id: "session", data: { sessionId: sid, round, created: isNew } });

      const mapper = new EventMapper(writer, { live: true });
      // Stream first, then send, so no early events are missed.
      const events = await anthropic.beta.sessions.events.stream(sid, {
        event_deltas: ["agent.message", "agent.thinking"],
      });
      const onAbort = () => {
        anthropic.beta.sessions.events
          .send(sid, { events: [{ type: "user.interrupt" }] })
          .catch(() => {});
        events.controller.abort();
      };
      req.signal.addEventListener("abort", onAbort, { once: true });

      await anthropic.beta.sessions.events.send(sid, {
        events: [
          {
            type: "user.message",
            content: [{ type: "text", text: isNew ? framePrompt(round, text, BRAIN) : text }],
          },
        ],
      });
      writer.write({ type: "data-status", data: { label: "Checking memory", at: Date.now() }, transient: true });

      try {
        for await (const event of events) {
          const result = mapper.handle(event);
          if (result) break;
          if (BRAIN && event.type === "agent.custom_tool_use") {
            const r = await brainTool(sid, event.name, event.input).catch((e: unknown) => ({
              text: e instanceof Error ? e.message : String(e),
              isError: true,
            }));
            mapper.customToolResult(event.id, r.text, r.isError);
            await anthropic.beta.sessions.events.send(sid, {
              events: [
                {
                  type: "user.custom_tool_result",
                  custom_tool_use_id: event.id,
                  content: [{ type: "text", text: r.text }],
                  is_error: r.isError,
                },
              ],
            });
          }
        }
      } finally {
        req.signal.removeEventListener("abort", onAbort);
        mapper.closeOpen();
        // One brain commit per turn, tagged with the session, so the memory panel can diff it.
        if (BRAIN) await brainCommit(sid, `web turn: ${text.slice(0, 60)}`).catch(() => {});
      }

      const session = await anthropic.beta.sessions.retrieve(sid);
      writer.write({
        type: "data-usage",
        id: "usage",
        data: toUsageInfo(session.usage, (performance.now() - started) / 1000),
      });
      writer.write({ type: "finish" });
    },
  });

  return createUIMessageStreamResponse({ stream, keepAliveMs: 15000 });
}
