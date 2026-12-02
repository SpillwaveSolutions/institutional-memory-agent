"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, isTextUIPart } from "ai";
import { ColumnsIcon, MessageSquareIcon } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Conversation, ConversationContent, ConversationEmptyState, ConversationScrollButton } from "@/components/ai-elements/conversation";
import { PromptInput, PromptInputBody, PromptInputFooter, PromptInputSubmit, PromptInputTextarea, PromptInputTools } from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { Suggestion, Suggestions } from "@/components/ai-elements/suggestion";
import type { AgentUIMessage, MemoryOp, RoundId, UsageInfo } from "@/lib/agent-types";
import { cn } from "@/lib/utils";
import { AgentMessage } from "./agent-message";
import { CompareView } from "./compare-view";
import { MemoryPanel } from "./memory-panel";
import { type SessionRow, SessionSidebar } from "./session-sidebar";

const TEST_QUESTION =
  "I just joined the company and I need read-only prod access to debug an issue tomorrow. What do I do? Be specific about the steps and the people I need to talk to.";
const RECALL_QUESTION =
  "Summarise everything you have learned about this domain across our previous sessions: current policies (with dates), who owns what, what changed over time, and anything you are unsure about.";

function UsageStrip({ usage, status }: { usage: UsageInfo | null; status: string | null }) {
  return (
    <div className="flex min-h-5 flex-wrap items-center gap-x-4 gap-y-1 px-1 pt-2 font-mono text-muted-foreground text-xs">
      {status ? <Shimmer className="font-sans text-xs">{status}</Shimmer> : null}
      {usage && (
        <>
          {usage.costUsd != null && <span>${usage.costUsd.toFixed(3)} session</span>}
          <span>{(usage.inputTokens / 1000).toFixed(1)}k in · {(usage.outputTokens / 1000).toFixed(1)}k out</span>
          {usage.cacheReadTokens > 0 && <span>{(usage.cacheReadTokens / 1000).toFixed(1)}k cached</span>}
          {usage.activeSeconds != null && <span>{Math.round(usage.activeSeconds)}s active</span>}
        </>
      )}
    </div>
  );
}

export function RecallApp() {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [round, setRound] = useState<RoundId | null>("round1");
  const [sessions, setSessions] = useState<SessionRow[]>([]);
  const [statusLabel, setStatusLabel] = useState<string | null>(null);
  const [usage, setUsage] = useState<UsageInfo | null>(null);
  const [memRefresh, setMemRefresh] = useState(0);
  const [view, setView] = useState<"chat" | "compare">("chat");
  const [loadError, setLoadError] = useState<string | null>(null);
  const [memoryFiles, setMemoryFiles] = useState<number | null>(null);
  // Only the latest transcript load may apply its result.
  const loadToken = useRef(0);

  const refreshSessions = useCallback(async () => {
    try {
      const res = await fetch("/api/sessions");
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Could not list sessions");
      setSessions(json.sessions);
      setLoadError(null);
    } catch (e) {
      setLoadError(e instanceof Error ? e.message : String(e));
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial fetch; state is set after the await
    refreshSessions();
  }, [refreshSessions]);

  const transport = useMemo(
    () =>
      new DefaultChatTransport<AgentUIMessage>({
        api: "/api/chat",
        // Send only the new text plus session state: the session holds the history.
        prepareSendMessagesRequest: ({ messages, body }) => {
          const last = messages[messages.length - 1];
          const text = last?.parts.filter(isTextUIPart).map((p) => p.text).join("") ?? "";
          return { body: { ...body, text } };
        },
      }),
    [],
  );

  const { messages, sendMessage, setMessages, status, stop, error } = useChat<AgentUIMessage>({
    transport,
    onData: (part) => {
      if (part.type === "data-session") {
        if (part.data.created) {
          setSessionId(part.data.sessionId);
          refreshSessions();
        }
      } else if (part.type === "data-status") {
        setStatusLabel(part.data.label);
      } else if (part.type === "data-usage") {
        setUsage(part.data);
      }
    },
    onFinish: () => {
      setStatusLabel(null);
      setMemRefresh((n) => n + 1);
      refreshSessions();
    },
    onError: () => setStatusLabel(null),
  });

  const running = status === "submitted" || status === "streaming";

  // Memory ops from the turn in flight, so the panel can light up files as they are touched.
  const liveOps = useMemo(() => {
    const last = messages[messages.length - 1];
    if (!running || last?.role !== "assistant") return [] as MemoryOp[];
    return last.parts.flatMap((p) => (p.type === "data-memory" ? [p.data] : []));
  }, [messages, running]);

  const newSession = () => {
    loadToken.current++;
    if (running) stop();
    setMessages([]);
    setSessionId(null);
    setUsage(null);
    setView("chat");
    setMemRefresh((n) => n + 1);
  };

  const openSession = async (id: string) => {
    if (running) return;
    const token = ++loadToken.current;
    setView("chat");
    setSessionId(id);
    setStatusLabel("Loading transcript");
    try {
      const res = await fetch(`/api/sessions/${id}`);
      const json = await res.json();
      if (token !== loadToken.current) return;
      if (!res.ok) throw new Error(json.error ?? "Could not load session");
      setMessages(json.messages);
      setUsage(json.session.usage);
      setRound(json.session.round && json.session.round !== "none" ? json.session.round : null);
    } catch (e) {
      if (token === loadToken.current) setLoadError(e instanceof Error ? e.message : String(e));
    } finally {
      if (token === loadToken.current) setStatusLabel(null);
    }
  };

  const send = (text: string) => {
    if (!text.trim() || running) return;
    setStatusLabel(sessionId ? "Sending" : "Starting session");
    sendMessage({ text }, { body: { sessionId, round } });
  };

  return (
    <div className="grid h-dvh grid-cols-1 grid-rows-[auto_1fr] lg:grid-cols-[260px_minmax(0,1fr)_400px]">
      <header className="col-span-full flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3">
        <div className="flex items-center gap-3">
          <div className="flex size-7 items-center justify-center rounded-lg bg-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0E0F12" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8" />
            </svg>
          </div>
          <span className="font-bold tracking-tight">Recall</span>
          <span className="hidden text-muted-foreground text-sm sm:inline">Institutional memory agent</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {sessionId && <span className="hidden rounded-full border px-2.5 py-1 font-mono text-muted-foreground text-xs md:inline">{sessionId.slice(0, 22)}…</span>}
          <div className="flex rounded-lg border p-0.5" role="tablist" aria-label="View">
            {(
              [
                ["chat", "Chat", MessageSquareIcon],
                ["compare", "Compare sessions", ColumnsIcon],
              ] as const
            ).map(([v, label, Icon]) => (
              <button
                key={v}
                type="button"
                role="tab"
                aria-selected={view === v}
                onClick={() => setView(v)}
                className={cn("flex h-8 items-center gap-1.5 rounded-md px-3 font-medium text-[13px]", view === v ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground")}
              >
                <Icon className="size-3.5" /> {label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="hidden min-h-0 lg:block">
        <SessionSidebar
          sessions={sessions}
          activeId={sessionId}
          round={round}
          locked={!!sessionId}
          memoryFiles={memoryFiles}
          onRound={setRound}
          onNew={newSession}
          onSelect={openSession}
          onRefresh={refreshSessions}
        />
      </div>

      <main className="flex min-h-0 min-w-0 flex-col">
        {view === "compare" ? (
          <CompareView key={sessions.map((s) => s.id).join()} sessions={sessions} />
        ) : (
          <>
            <Conversation className="min-h-0 flex-1">
              <ConversationContent className="mx-auto w-full max-w-3xl gap-6 px-6 py-8">
                {messages.length === 0 ? (
                  <ConversationEmptyState className="gap-6">
                    <div className="flex flex-col items-center gap-2 text-center">
                      <h1 className="font-semibold text-2xl tracking-tight">Same question. Sharper answer.</h1>
                      <p className="max-w-md text-muted-foreground text-sm leading-relaxed">
                        Pick the documents for this session, then ask. The agent checks its memory first, reads the docs, and decides what to remember, update or forget.
                      </p>
                    </div>
                    <Suggestions className="max-w-full">
                      <Suggestion suggestion="Prod access question" onClick={() => send(TEST_QUESTION)} />
                      <Suggestion suggestion="What have you learned?" onClick={() => send(RECALL_QUESTION)} />
                    </Suggestions>
                  </ConversationEmptyState>
                ) : (
                  messages.map((m, i) => <AgentMessage key={m.id} message={m} round={round} running={running && i === messages.length - 1} />)
                )}
                {running && messages[messages.length - 1]?.role === "user" && (
                  <Shimmer className="text-muted-foreground text-sm">{statusLabel ?? "Starting session"}</Shimmer>
                )}
                {(error || loadError) && (
                  <p className="rounded-xl border border-destructive/40 bg-del-bg p-3 text-del-fg text-sm">{error?.message ?? loadError}</p>
                )}
              </ConversationContent>
              <ConversationScrollButton />
            </Conversation>
            <div className="mx-auto w-full max-w-3xl px-6 pb-5">
              <PromptInput
                onSubmit={(msg) => send(msg.text)}
                className="rounded-2xl border bg-card"
              >
                <PromptInputBody>
                  <PromptInputTextarea placeholder={sessionId ? "Follow up in this session…" : "Ask about policies, people, processes…"} />
                </PromptInputBody>
                <PromptInputFooter>
                  <PromptInputTools>
                    <span className="px-2 text-muted-foreground text-xs">
                      {sessionId ? "Continuing session" : round ? `New session with ${round.replace("round", "round ")} docs` : "New session, memory only"}
                    </span>
                  </PromptInputTools>
                  <PromptInputSubmit status={status} onStop={stop} />
                </PromptInputFooter>
              </PromptInput>
              <UsageStrip usage={usage} status={running ? statusLabel : null} />
            </div>
          </>
        )}
      </main>

      <div className="hidden min-h-0 lg:block">
        <MemoryPanel sessionId={sessionId} liveOps={liveOps} refreshKey={memRefresh} running={running} onFileCount={setMemoryFiles} />
      </div>
    </div>
  );
}
