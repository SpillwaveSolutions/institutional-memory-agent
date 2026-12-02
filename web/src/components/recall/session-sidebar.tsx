"use client";

import { PlusIcon, RefreshCwIcon, TerminalSquareIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUNDS, type RoundId } from "@/lib/agent-types";
import { cn } from "@/lib/utils";

export type SessionRow = {
  id: string;
  title: string | null;
  status: string;
  createdAt: string;
  round: string | null;
  source: string | null;
  label: string | null;
  costUsd: number | null;
  activeSeconds: number | null;
};

const ROUND_DOT: Record<string, string> = { round1: "bg-sky-400", round2: "bg-primary", round3: "bg-rose-400", none: "bg-violet-400" };

export function roundLabel(s: Pick<SessionRow, "round" | "label">) {
  if (s.round && s.round in ROUNDS) return ROUNDS[s.round as RoundId].label;
  if (s.label) return s.label.replace("session", "Session ");
  return "Memory only";
}

function RoundButton({ active, disabled, onClick, children }: { active: boolean; disabled: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "h-9 rounded-lg border text-xs transition-colors disabled:cursor-not-allowed",
        active ? "border-primary bg-warm-bg font-semibold text-warm" : "text-foreground/80 hover:bg-accent disabled:opacity-40",
      )}
    >
      {children}
    </button>
  );
}

export function SessionSidebar({
  sessions,
  activeId,
  round,
  locked,
  memoryFiles,
  onRound,
  onNew,
  onSelect,
  onRefresh,
}: {
  sessions: SessionRow[];
  activeId: string | null;
  round: RoundId | null;
  locked: boolean;
  memoryFiles: number | null;
  onRound: (r: RoundId | null) => void;
  onNew: () => void;
  onSelect: (id: string) => void;
  onRefresh: () => void;
}) {
  return (
    <nav aria-label="Sessions" className="flex h-full min-h-0 flex-col gap-6 border-r p-4">
      <Button onClick={onNew} className="h-11 rounded-xl font-semibold">
        <PlusIcon className="size-4" /> New session
      </Button>

      <section className="flex flex-col gap-2">
        <h2 className="font-semibold text-[11px] text-muted-foreground uppercase tracking-[0.08em]">Documents for this session</h2>
        <div className="grid grid-cols-2 gap-1.5">
          {(Object.keys(ROUNDS) as RoundId[]).map((r) => (
            <RoundButton key={r} active={round === r} disabled={locked} onClick={() => onRound(r)}>
              {ROUNDS[r].label}
            </RoundButton>
          ))}
          <RoundButton active={round === null} disabled={locked} onClick={() => onRound(null)}>
            Memory only
          </RoundButton>
        </div>
        <p className="text-muted-foreground text-xs leading-relaxed">{round ? ROUNDS[round].blurb : "No new docs. Answers come from memory alone."}</p>
        {!locked && round === "round1" && !!memoryFiles && (
          <p className="rounded-lg border border-primary/40 bg-warm-bg p-2.5 text-warm text-xs leading-relaxed">
            The memory store already holds {memoryFiles} {memoryFiles === 1 ? "file" : "files"}, so this run is not a clean session 1 baseline. The CLI refuses this unless FRESH=1; use a fresh store for the real baseline.
          </p>
        )}
        {locked && <p className="text-muted-foreground text-xs">Docs are fixed once a session starts. Start a new session to load other docs.</p>}
      </section>

      <section className="flex min-h-0 flex-1 flex-col gap-2">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-[11px] text-muted-foreground uppercase tracking-[0.08em]">Sessions</h2>
          <Button variant="ghost" size="icon-sm" aria-label="Refresh sessions" onClick={onRefresh}>
            <RefreshCwIcon className="size-3.5" />
          </Button>
        </div>
        <ul className="flex min-h-0 flex-col gap-1 overflow-y-auto">
          {sessions.length === 0 && <li className="text-muted-foreground text-xs">No sessions on this memory store yet.</li>}
          {sessions.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => onSelect(s.id)}
                className={cn(
                  "flex w-full flex-col gap-1 rounded-xl border px-3 py-2.5 text-left transition-colors",
                  s.id === activeId ? "border-input bg-secondary" : "border-transparent hover:bg-accent",
                )}
              >
                <span className="flex items-center gap-2 font-medium text-[13px]">
                  <span className={cn("size-2 shrink-0 rounded-full", ROUND_DOT[s.round ?? (s.label ? "round1" : "none")] ?? "bg-muted-foreground", s.status === "running" && "animate-pulse")} />
                  <span className="truncate">{roundLabel(s)}</span>
                  {s.source === "cli" && <TerminalSquareIcon className="ml-auto size-3.5 shrink-0 text-muted-foreground" aria-label="Run from the CLI" />}
                </span>
                <span className="truncate text-muted-foreground text-xs">
                  {s.status === "running" ? "Running" : new Date(s.createdAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}
                  {s.costUsd != null && ` · $${s.costUsd.toFixed(2)}`}
                  {s.activeSeconds != null && ` · ${Math.round(s.activeSeconds)}s`}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </nav>
  );
}
