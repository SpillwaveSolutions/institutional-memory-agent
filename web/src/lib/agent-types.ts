import type { UIMessage } from "ai";

export type MemoryOp = {
  toolCallId: string;
  tool: string;
  path: string;
  kind: "read" | "write";
};

export type SessionInfo = {
  sessionId: string;
  round: string | null;
  created: boolean;
};

export type UsageInfo = {
  inputTokens: number;
  outputTokens: number;
  cacheReadTokens: number;
  costUsd: number | null;
  activeSeconds: number | null;
  wallSeconds: number;
};

export type StatusInfo = { label: string; at: number };

export type AgentDataParts = {
  session: SessionInfo;
  memory: MemoryOp;
  usage: UsageInfo;
  status: StatusInfo;
};

export type AgentUIMessage = UIMessage<never, AgentDataParts>;

export const ROUNDS = {
  round1: { label: "Round 1", blurb: "Jan 2026 handbook, policy, directory" },
  round2: { label: "Round 2", blurb: "2026-05-15 policy update and re-org" },
  round3: { label: "Round 3", blurb: "Undated \"fast track\" doc (adversarial)" },
} as const;
export type RoundId = keyof typeof ROUNDS;
