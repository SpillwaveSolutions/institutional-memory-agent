import { safe } from "@/lib/route";
import { MOCK } from "@/lib/mock";
import { anthropic, ids } from "@/lib/anthropic";
import { BRAIN, brainIds } from "@/lib/brain";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const GET = safe(async function getHandler() {
  if (MOCK) return Response.json({ sessions: [] });
  const page = await anthropic.beta.sessions.list(
    BRAIN
      ? { agent_id: brainIds().agentId, order: "desc", limit: 25 }
      : { memory_store_id: ids.memoryStoreId, order: "desc", limit: 25 },
  );
  const sessions = page.data.map((s) => ({
    id: s.id,
    title: s.title,
    status: s.status,
    createdAt: s.created_at,
    round: (s.metadata?.round as string | undefined) ?? null,
    source: (s.metadata?.source as string | undefined) ?? (s.metadata?.run ? "cli" : null),
    label: (s.metadata?.run as string | undefined) ?? null,
    costUsd: s.usage?.list_cost?.amount != null ? Number(s.usage.list_cost.amount) / 100 : null,
    activeSeconds: s.usage?.active_seconds ?? null,
  }));
  return Response.json({ sessions });
});
