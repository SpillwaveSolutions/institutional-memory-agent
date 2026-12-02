"use client";

import { isTextUIPart } from "ai";
import { useEffect, useState } from "react";
import { MessageResponse } from "@/components/ai-elements/message";
import { Shimmer } from "@/components/ai-elements/shimmer";
import type { AgentUIMessage, UsageInfo } from "@/lib/agent-types";
import { type SessionRow, roundLabel } from "./session-sidebar";

type Transcript = { session: { id: string; round: string | null; usage: UsageInfo }; messages: AgentUIMessage[] };

// Match the CLI scripts: the answer is the text sent after the last tool call, not the commentary between calls.
function finalAnswer(t: Transcript) {
  const last = [...t.messages].reverse().find((m) => m.role === "assistant");
  if (!last) return "";
  const lastTool = last.parts.findLastIndex((p) => p.type === "dynamic-tool");
  return last.parts.slice(lastTool + 1).filter(isTextUIPart).map((p) => p.text).join("\n\n");
}
function question(t: Transcript) {
  const first = t.messages.find((m) => m.role === "user");
  return first?.parts.filter(isTextUIPart).map((p) => p.text).join("") ?? "";
}

function Column({ id, sessions, onPick }: { id: string | null; sessions: SessionRow[]; onPick: (id: string) => void }) {
  const [t, setT] = useState<Transcript | null>(null);
  useEffect(() => {
    if (!id) return;
    let live = true;
    fetch(`/api/sessions/${id}`)
      .then((r) => r.json())
      .then((j) => {
        if (live) setT(j);
      });
    return () => {
      live = false;
    };
  }, [id]);
  const row = sessions.find((s) => s.id === id);
  return (
    <section className="flex min-w-0 flex-[1_1_420px] flex-col gap-4 rounded-2xl border bg-card/30 p-5">
      <label className="flex flex-col gap-1.5 text-muted-foreground text-xs">
        Session
        <select value={id ?? ""} onChange={(e) => onPick(e.target.value)} className="h-10 rounded-lg border bg-background px-3 text-foreground text-sm">
          <option value="" disabled>
            Pick a session
          </option>
          {sessions.map((s) => (
            <option key={s.id} value={s.id}>
              {roundLabel(s)} · {new Date(s.createdAt).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}
            </option>
          ))}
        </select>
      </label>
      {!id ? null : !t ? (
        <Shimmer className="text-sm">Loading transcript</Shimmer>
      ) : (
        <>
          <div className="flex flex-wrap gap-2 font-mono text-muted-foreground text-xs">
            <span className="rounded-full border px-2.5 py-1 text-foreground/90">{row ? roundLabel(row) : "Session"}</span>
            {t.session.usage.costUsd != null && <span className="rounded-full border px-2.5 py-1">${t.session.usage.costUsd.toFixed(3)}</span>}
            {t.session.usage.activeSeconds != null && <span className="rounded-full border px-2.5 py-1">{Math.round(t.session.usage.activeSeconds)}s active</span>}
            <span className="rounded-full border px-2.5 py-1">{(t.session.usage.inputTokens / 1000).toFixed(1)}k in</span>
          </div>
          <p className="text-muted-foreground text-sm italic">{question(t)}</p>
          <MessageResponse className="text-[15px] leading-relaxed">{finalAnswer(t) || "_No answer in this session._"}</MessageResponse>
        </>
      )}
    </section>
  );
}

export function CompareView({ sessions }: { sessions: SessionRow[] }) {
  const done = sessions.filter((s) => s.status !== "running");
  // Default to the two most recent finished sessions, older on the left.
  const [a, setA] = useState<string | null>(done[1]?.id ?? null);
  const [b, setB] = useState<string | null>(done[0]?.id ?? null);
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-6">
      <div>
        <h1 className="font-semibold text-xl tracking-tight">Same question, two sessions</h1>
        <p className="text-muted-foreground text-sm">One agent, one memory store. See how the answer changed once the agent learned something new.</p>
      </div>
      <div className="flex flex-wrap gap-4">
        <Column key={`a-${a}`} id={a} sessions={done} onPick={setA} />
        <Column key={`b-${b}`} id={b} sessions={done} onPick={setB} />
      </div>
    </div>
  );
}
