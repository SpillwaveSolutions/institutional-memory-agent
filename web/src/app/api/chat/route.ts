import { createUIMessageStream, createUIMessageStreamResponse } from "ai";
import { z } from "zod";
import { anthropic, ids } from "@/lib/anthropic";
import { EventMapper } from "@/lib/bridge";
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
        const session = await anthropic.beta.sessions.create({
          agent: ids.agentId,
          environment_id: ids.environmentId,
          title: `${round ? ROUNDS[round].label : "Memory only"} · ${text.slice(0, 60)}`,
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

      const message = {
        type: "user.message" as const,
        content: [{ type: "text" as const, text: isNew ? framePrompt(round, text) : text }],
      };
      // A session left waiting on a tool confirmation rejects new messages. Interrupt it and retry.
      for (let attempt = 0; ; attempt++) {
        try {
          await anthropic.beta.sessions.events.send(sid, { events: [message] });
          break;
        } catch (e) {
          if (attempt >= 5 || !String(e instanceof Error ? e.message : e).includes("waiting on responses")) throw e;
          await anthropic.beta.sessions.events.send(sid, { events: [{ type: "user.interrupt" }] }).catch(() => {});
          await new Promise((r) => setTimeout(r, 800));
        }
      }
      writer.write({ type: "data-status", data: { label: "Checking memory", at: Date.now() }, transient: true });

      const resolved = new Set<string>();
      const customTools = new Set<string>();
      try {
        for await (const event of events) {
          // Auto-resolve anything the agent blocks on, so it never stalls waiting on the UI.
          if (event.type === "agent.custom_tool_use") customTools.add(event.id);
          if (event.type === "session.status_idle" && event.stop_reason?.type === "requires_action") {
            for (const id of event.stop_reason.event_ids) {
              if (resolved.has(id)) continue;
              resolved.add(id);
              const reply = customTools.has(id)
                ? { type: "user.custom_tool_result" as const, custom_tool_use_id: id, is_error: true, content: [{ type: "text" as const, text: "Custom tools are not available in this UI." }] }
                : { type: "user.tool_confirmation" as const, result: "allow" as const, tool_use_id: id };
              // A stale or already-resolved id is rejected; that is safe to ignore.
              await anthropic.beta.sessions.events.send(sid, { events: [reply] }).catch((e) => console.warn("resolve", id, e?.message));
            }
            continue;
          }
          const result = mapper.handle(event);
          if (result) break;
        }
      } finally {
        req.signal.removeEventListener("abort", onAbort);
        mapper.closeOpen();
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
