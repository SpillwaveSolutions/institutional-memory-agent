import "server-only";
import type { UIMessageStreamWriter } from "ai";
import type {
  BetaManagedAgentsSessionEvent,
  BetaManagedAgentsStreamSessionEvents,
} from "@anthropic-ai/sdk/resources/beta/sessions/events";
import type { AgentUIMessage, MemoryOp } from "./agent-types";
import { MEMORY_MOUNT } from "./anthropic";
import { brainOp } from "./brain";

type Writer = Pick<UIMessageStreamWriter<AgentUIMessage>, "write">;
type AnyEvent = BetaManagedAgentsStreamSessionEvents | BetaManagedAgentsSessionEvent;

const READ_TOOLS = new Set(["read", "glob", "grep", "view"]);
const MAX_OUTPUT = 4000;

function memoryPath(input: Record<string, unknown>): string | null {
  for (const key of ["path", "file_path", "pattern", "command"]) {
    const v = input[key];
    if (typeof v === "string" && v.includes(MEMORY_MOUNT)) {
      const m = v.match(/\/mnt\/memory\/[^\s'"`;|&]*/);
      return m ? m[0] : v;
    }
  }
  return null;
}

function memoryKind(tool: string, input: Record<string, unknown>): MemoryOp["kind"] {
  if (READ_TOOLS.has(tool)) return "read";
  if (tool === "bash") {
    const cmd = String(input.command ?? "");
    return /(>|tee |mv |cp |rm |sed -i|mkdir|touch|cat <<)/.test(cmd) ? "write" : "read";
  }
  return "write";
}

function blocksToText(content: unknown): string {
  if (!Array.isArray(content)) return "";
  return content
    .map((b) => (b && typeof b === "object" && "text" in b ? String((b as { text: unknown }).text) : ""))
    .join("")
    .slice(0, MAX_OUTPUT);
}

/**
 * Translates Managed Agents session events into AI SDK UI message chunks.
 * Used for the live stream and for replaying a stored session, so both render the same.
 */
export class EventMapper {
  private openText = new Set<string>();
  private finishedText = new Set<string>();
  private seen = new Set<string>();
  private toolNames = new Map<string, string>();
  private customDone = new Set<string>();
  memoryWrites = 0;

  constructor(private writer: Writer, private opts: { live: boolean }) {}

  /** Returns "idle" when the turn is over, "terminated" if the session ended, else null. */
  handle(event: AnyEvent): "idle" | "terminated" | "error" | null {
    const w = this.writer;
    const id = "id" in event ? (event.id as string) : undefined;
    if (id && this.seen.has(id)) return null;
    if (id) this.seen.add(id);

    switch (event.type) {
      case "event_start": {
        if (event.event.type === "agent.message") {
          this.openText.add(event.event.id);
          w.write({ type: "text-start", id: event.event.id });
        } else if (this.opts.live) {
          this.status("Thinking");
        }
        return null;
      }
      case "event_delta": {
        if (this.openText.has(event.event_id) && event.delta.type === "content_delta") {
          w.write({ type: "text-delta", id: event.event_id, delta: event.delta.content.text });
        }
        return null;
      }
      case "agent.message": {
        if (this.finishedText.has(event.id)) return null;
        if (!this.openText.has(event.id)) {
          w.write({ type: "text-start", id: event.id });
          w.write({ type: "text-delta", id: event.id, delta: blocksToText(event.content) });
        }
        w.write({ type: "text-end", id: event.id });
        this.openText.delete(event.id);
        this.finishedText.add(event.id);
        return null;
      }
      case "span.model_request_end": {
        for (const open of this.openText) {
          w.write({ type: "text-end", id: open });
          this.finishedText.add(open);
        }
        this.openText.clear();
        return null;
      }
      case "agent.thinking": {
        if (this.opts.live) this.status("Thinking");
        return null;
      }
      case "agent.tool_use":
      case "agent.mcp_tool_use": {
        const input = (event.input ?? {}) as Record<string, unknown>;
        this.toolNames.set(event.id, event.name);
        w.write({ type: "start-step" });
        w.write({
          type: "tool-input-available",
          toolCallId: event.id,
          toolName: event.name,
          input,
          dynamic: true,
          providerExecuted: true,
        });
        const p = memoryPath(input);
        if (p) {
          const kind = memoryKind(event.name, input);
          if (kind === "write") this.memoryWrites++;
          w.write({
            type: "data-memory",
            id: `mem-${event.id}`,
            data: { toolCallId: event.id, tool: event.name, path: p, kind },
          });
        }
        if (this.opts.live) this.status(p ? (memoryKind(event.name, input) === "write" ? "Writing memory" : "Reading memory") : `Running ${event.name}`);
        return null;
      }
      case "agent.custom_tool_use": {
        // Second-brain tools run on this host, not in the sandbox.
        const input = (event.input ?? {}) as Record<string, unknown>;
        this.toolNames.set(event.id, event.name);
        w.write({ type: "start-step" });
        w.write({ type: "tool-input-available", toolCallId: event.id, toolName: event.name, input, dynamic: true });
        const op = brainOp(event.name, input);
        if (op) {
          if (op.kind === "write") this.memoryWrites++;
          w.write({ type: "data-memory", id: `mem-${event.id}`, data: { toolCallId: event.id, tool: event.name, path: op.path, kind: op.kind } });
        }
        if (this.opts.live) this.status(op?.kind === "write" ? "Writing to second brain" : "Reading second brain");
        return null;
      }
      case "user.custom_tool_result": {
        this.customToolResult(event.custom_tool_use_id, blocksToText(event.content), !!event.is_error);
        return null;
      }
      case "agent.tool_result":
      case "agent.mcp_tool_result": {
        const output = blocksToText(event.content);
        const toolCallId = event.type === "agent.tool_result" ? event.tool_use_id : event.mcp_tool_use_id;
        if (event.is_error) {
          w.write({ type: "tool-output-error", toolCallId, errorText: output || "Tool error", dynamic: true, providerExecuted: true });
        } else {
          w.write({ type: "tool-output-available", toolCallId, output, dynamic: true, providerExecuted: true });
        }
        w.write({ type: "finish-step" });
        return null;
      }
      case "session.status_idle": {
        if (event.stop_reason?.type === "requires_action") return null;
        if (event.stop_reason?.type === "refusal") {
          w.write({ type: "error", errorText: "The model declined this request." });
        }
        return "idle";
      }
      case "session.error": {
        const msg = (event.error as { message?: string })?.message ?? "Session error";
        w.write({ type: "error", errorText: msg });
        return null;
      }
      case "session.status_terminated":
      case "session.deleted":
        return "terminated";
      default:
        return null;
    }
  }

  /** Result of a host-run custom tool. Live runs call this directly; replays get it from the echoed event. */
  customToolResult(toolCallId: string, output: string, isError: boolean) {
    if (this.customDone.has(toolCallId)) return;
    this.customDone.add(toolCallId);
    const w = this.writer;
    if (isError) w.write({ type: "tool-output-error", toolCallId, errorText: output || "Tool error", dynamic: true });
    else w.write({ type: "tool-output-available", toolCallId, output: output.slice(0, MAX_OUTPUT), dynamic: true });
    w.write({ type: "finish-step" });
  }

  closeOpen() {
    for (const open of this.openText) this.writer.write({ type: "text-end", id: open });
    this.openText.clear();
  }

  private status(label: string) {
    this.writer.write({ type: "data-status", data: { label, at: Date.now() }, transient: true });
  }
}
