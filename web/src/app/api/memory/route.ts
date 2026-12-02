import type { BetaManagedAgentsMemoryVersion } from "@anthropic-ai/sdk/resources/beta/memory-stores/memory-versions";
import { safe } from "@/lib/route";
import { MOCK, mockMemory } from "@/lib/mock";
import { anthropic, ids } from "@/lib/anthropic";
import { BRAIN, brainMemory } from "@/lib/brain";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export type MemoryFile = { id: string; path: string; content: string; updatedAt: string; versions: number };
export type MemoryChange = {
  memoryId: string;
  path: string;
  operation: "created" | "modified" | "deleted";
  before: string | null;
  after: string | null;
  at: string;
};

async function collect<T>(it: AsyncIterable<T>, max = 500): Promise<T[]> {
  const out: T[] = [];
  for await (const x of it) {
    out.push(x);
    if (out.length >= max) break;
  }
  return out;
}

export const GET = safe(async function getHandler(req: Request) {
  const sessionId = new URL(req.url).searchParams.get("sessionId");
  if (sessionId && !/^[A-Za-z0-9_-]+$/.test(sessionId)) return Response.json({ error: "Bad id" }, { status: 400 });
  if (MOCK) return Response.json(sessionId ? mockMemory : { ...mockMemory, changes: [] });
  // Same {files, changes, versionCount} shape from the brain's git history, plus a concept graph.
  if (BRAIN) return Response.json(await brainMemory(sessionId));
  const store = ids.memoryStoreId;

  const [items, allVersions] = await Promise.all([
    collect(anthropic.beta.memoryStores.memories.list(store, { path_prefix: "/", view: "full" })),
    collect(anthropic.beta.memoryStores.memoryVersions.list(store, { view: "full" })),
  ]);
  const byMemory = new Map<string, BetaManagedAgentsMemoryVersion[]>();
  for (const v of allVersions) {
    const list = byMemory.get(v.memory_id) ?? [];
    list.push(v);
    byMemory.set(v.memory_id, list);
  }
  for (const list of byMemory.values()) list.sort((a, b) => a.created_at.localeCompare(b.created_at));

  const files: MemoryFile[] = items
    .filter((m) => m.type === "memory")
    .map((m) => {
      const mem = m as Extract<typeof m, { type: "memory" }>;
      return {
        id: mem.id,
        path: mem.path,
        content: mem.content ?? "",
        updatedAt: mem.updated_at,
        versions: byMemory.get(mem.id)?.length ?? 1,
      };
    })
    .sort((a, b) => a.path.localeCompare(b.path));

  // What one session changed: for each memory it touched, the content before the
  // session's first write and after its last one.
  let changes: MemoryChange[] = [];
  if (sessionId) {
    const touched = await collect(anthropic.beta.memoryStores.memoryVersions.list(store, { session_id: sessionId, view: "full" }));
    const memIds = [...new Set(touched.map((v) => v.memory_id))];
    changes = memIds.map((memoryId) => {
      const lineage = byMemory.get(memoryId) ?? [];
      const mine = touched.filter((v) => v.memory_id === memoryId).sort((a, b) => a.created_at.localeCompare(b.created_at));
      const first = mine[0];
      const last = mine[mine.length - 1];
      const firstIdx = lineage.findIndex((v) => v.id === first.id);
      const prior = firstIdx > 0 ? lineage[firstIdx - 1] : null;
      const operation = !prior ? "created" : last.operation === "deleted" ? "deleted" : "modified";
      return {
        memoryId,
        path: last.path ?? prior?.path ?? "(redacted)",
        operation,
        before: prior?.content ?? null,
        after: last.operation === "deleted" ? null : (last.content ?? null),
        at: last.created_at,
      };
    });
    changes.sort((a, b) => a.path.localeCompare(b.path));
  }

  return Response.json({ files, changes, versionCount: allVersions.length });
});
