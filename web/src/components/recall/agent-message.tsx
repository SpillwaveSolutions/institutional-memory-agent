"use client";

import { isDataUIPart, isDynamicToolUIPart, isTextUIPart, type DynamicToolUIPart } from "ai";
import { BrainIcon, CheckIcon, ChevronDownIcon, CircleIcon, FileTextIcon, TerminalIcon, XIcon } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import { Shimmer } from "@/components/ai-elements/shimmer";
import type { AgentUIMessage, MemoryOp } from "@/lib/agent-types";
import { cn } from "@/lib/utils";

type Block =
  | { kind: "text"; text: string; key: string }
  | { kind: "work"; tools: DynamicToolUIPart[]; key: string };

function blocks(message: AgentUIMessage): Block[] {
  const out: Block[] = [];
  message.parts.forEach((p, i) => {
    if (isTextUIPart(p)) {
      if (p.text.trim()) out.push({ kind: "text", text: p.text, key: `t${i}` });
    } else if (isDynamicToolUIPart(p)) {
      const last = out[out.length - 1];
      if (last?.kind === "work") last.tools.push(p);
      else out.push({ kind: "work", tools: [p], key: `w${i}` });
    }
  });
  return out;
}

function shortPath(input: unknown): string {
  const o = (input ?? {}) as Record<string, unknown>;
  const v = String(o.path ?? o.file_path ?? o.command ?? o.pattern ?? "");
  return v.replace("/mnt/memory/institutional-memory", "memory:").replace("/workspace/docs/", "docs:");
}

const LEADS_WITH_CHANGE = /\b(changed|no longer|updated|superseded|replac(ed|es)|new policy|previously)\b/i;

function WorkGroup({ tools, memOps, running }: { tools: DynamicToolUIPart[]; memOps: Map<string, MemoryOp>; running: boolean }) {
  const writes = tools.filter((t) => memOps.get(t.toolCallId)?.kind === "write").length;
  return (
    <Collapsible defaultOpen={false} className="rounded-xl border bg-card/40">
      <CollapsibleTrigger className="group flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm text-muted-foreground hover:text-foreground">
        <span className="flex items-center gap-2">
          <ChevronDownIcon className="size-4 transition-transform group-data-[state=open]:rotate-180" />
          {running ? <Shimmer>{`Working · ${tools.length} steps`}</Shimmer> : <span>{`Worked · ${tools.length} ${tools.length === 1 ? "step" : "steps"}`}</span>}
        </span>
        {writes > 0 && (
          <span className="flex items-center gap-1.5 rounded-full border border-warm-border bg-warm-bg px-2 py-0.5 font-medium text-[11px] text-warm uppercase tracking-wider">
            <BrainIcon className="size-3" />
            {writes} memory {writes === 1 ? "write" : "writes"}
          </span>
        )}
      </CollapsibleTrigger>
      <CollapsibleContent>
        <ol className="flex flex-col gap-0.5 px-2 pb-2 font-mono text-[12.5px]">
          {tools.map((t) => {
            const mem = memOps.get(t.toolCallId);
            const state = t.state;
            return (
              <li key={t.toolCallId}>
                <details className={cn("group/step rounded-md", mem?.kind === "write" && "bg-warm-bg/60")}>
                  <summary className="flex cursor-pointer list-none items-center gap-2.5 rounded-md px-2 py-1.5 hover:bg-accent">
                    {state === "output-available" ? (
                      <CheckIcon className="size-3.5 shrink-0 text-add-fg" />
                    ) : state === "output-error" ? (
                      <XIcon className="size-3.5 shrink-0 text-destructive" />
                    ) : (
                      <CircleIcon className="size-3.5 shrink-0 animate-pulse text-warm" />
                    )}
                    <span className={cn("w-12 shrink-0", mem?.kind === "write" ? "text-warm" : "text-foreground/80")}>{t.toolName}</span>
                    <span className="truncate text-muted-foreground">{shortPath(t.input)}</span>
                    {mem && (
                      <span className={cn("ml-auto shrink-0 font-sans font-semibold text-[10px] uppercase tracking-wider", mem.kind === "write" ? "text-warm" : "text-muted-foreground")}>
                        {mem.kind === "write" ? "memory write" : "memory"}
                      </span>
                    )}
                  </summary>
                  {t.state === "output-available" || t.state === "output-error" ? (
                    <pre className="mx-2 mb-2 max-h-56 overflow-auto whitespace-pre-wrap rounded-md bg-background/80 p-3 text-[11.5px] text-muted-foreground">
                      {t.state === "output-error" ? t.errorText : String(t.output ?? "") || "(no output)"}
                    </pre>
                  ) : null}
                </details>
              </li>
            );
          })}
        </ol>
      </CollapsibleContent>
    </Collapsible>
  );
}

export function AgentMessage({ message, running, round }: { message: AgentUIMessage; running: boolean; round: string | null }) {
  if (message.role === "user") {
    const text = message.parts.filter(isTextUIPart).map((p) => p.text).join("");
    return (
      <Message from="user">
        <MessageContent className="text-[15px] leading-relaxed">{text}</MessageContent>
      </Message>
    );
  }

  const memOps = new Map<string, MemoryOp>();
  for (const p of message.parts) if (isDataUIPart(p) && p.type === "data-memory") memOps.set(p.data.toolCallId, p.data as MemoryOp);
  const bs = blocks(message);
  const firstText = bs.find((b) => b.kind === "text");
  const showChange = round && round !== "round1" && firstText?.kind === "text" && LEADS_WITH_CHANGE.test(firstText.text.slice(0, 400));

  return (
    <Message from="assistant" className="max-w-full">
      <div className="flex flex-col gap-4">
        {bs.map((b, i) =>
          b.kind === "work" ? (
            <WorkGroup key={b.key} tools={b.tools} memOps={memOps} running={running && i === bs.length - 1} />
          ) : (
            <div key={b.key} className="flex flex-col gap-3">
              {showChange && b === firstText && (
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-warm-border bg-warm-bg px-2.5 py-1 font-semibold text-[11px] text-warm uppercase tracking-wider">
                  <FileTextIcon className="size-3" /> Leads with what changed
                </span>
              )}
              <MessageResponse className="text-[15px] leading-relaxed">{b.text}</MessageResponse>
            </div>
          ),
        )}
        {bs.length === 0 && running && (
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <TerminalIcon className="size-4" /> <Shimmer>Starting the session sandbox</Shimmer>
          </div>
        )}
      </div>
    </Message>
  );
}
