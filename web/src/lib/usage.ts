import type { BetaManagedAgentsSessionUsage } from "@anthropic-ai/sdk/resources/beta/sessions/sessions";
import type { UsageInfo } from "./agent-types";

export function toUsageInfo(
  usage: BetaManagedAgentsSessionUsage | undefined,
  wallSeconds: number,
): UsageInfo {
  const cost = usage?.list_cost?.amount;
  return {
    inputTokens: usage?.input_tokens ?? 0,
    outputTokens: usage?.output_tokens ?? 0,
    cacheReadTokens: usage?.cache_read_input_tokens ?? 0,
    costUsd: cost != null ? Number(cost) / 100 : null,
    activeSeconds: usage?.active_seconds ?? null,
    wallSeconds: Math.round(wallSeconds * 10) / 10,
  };
}
