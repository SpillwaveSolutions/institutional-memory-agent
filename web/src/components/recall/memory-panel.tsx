"use client";

import { diffLines } from "diff";
import { BrainIcon, FileIcon, RefreshCwIcon } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { FileTree, FileTreeFile, FileTreeFolder, FileTreeIcon, FileTreeName } from "@/components/ai-elements/file-tree";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { MemoryOp } from "@/lib/agent-types";
import { cn } from "@/lib/utils";

type MemoryFile = { id: string; path: string; content: string; updatedAt: string; versions: number };
type MemoryChange = { memoryId: string; path: string; operation: "created" | "modified" | "deleted"; before: string | null; after: string | null; at: string };
type GraphNode = { path: string; type: string | null; title: string | null; truthState: string; status: string | null; effectiveDate: string | null; owner: string | null };
type GraphEdge = { from: string; to: string; rel: string };
type Data = {
  files: MemoryFile[];
  changes: MemoryChange[];
  versionCount: number;
  // Present only on the second-brain backend (MEMORY_BACKEND=second_brain).
  graph?: { nodes: GraphNode[]; edges: GraphEdge[] };
  backend?: string;
  tenant?: string;
};

const TYPE_ORDER = ["DecisionRecord", "Playbook", "Reference", "Discovery", "Question"];
const TYPE_LABEL: Record<string, string> = {
  DecisionRecord: "Policies",
  Playbook: "Playbooks",
  Reference: "People and roles",
  Discovery: "Source summaries",
  Question: "Open questions",
};

/** The second brain as a typed graph: concepts by type, superseded ones struck through, edges listed. */
function BrainGraph({ graph, hot, onSelect }: { graph: NonNullable<Data["graph"]>; hot: Set<string>; onSelect: (p: string) => void }) {
  const byPath = new Map(graph.nodes.map((n) => [n.path, n]));
  const groups = TYPE_ORDER.map((t) => ({ t, nodes: graph.nodes.filter((n) => n.type === t) })).filter((g) => g.nodes.length);
  return (
    <div className="flex flex-col gap-4">
      <p className="text-muted-foreground text-xs">
        {graph.nodes.length} concepts, {graph.edges.length} typed edges. Superseded concepts stay as history.
      </p>
      {groups.map((g) => (
        <section key={g.t} className="flex flex-col gap-2">
          <h3 className="font-semibold text-[11px] text-muted-foreground uppercase tracking-wider">{TYPE_LABEL[g.t] ?? g.t}</h3>
          {g.nodes.map((n) => {
            const out = graph.edges.filter((e) => e.from === n.path);
            const superseded = n.truthState === "superseded";
            return (
              <button
                type="button"
                key={n.path}
                onClick={() => onSelect(n.path)}
                className={cn("rounded-xl border bg-card px-3 py-2 text-left text-xs transition-colors hover:border-warm", hot.has(n.path) && "mem-flash", superseded && "opacity-60")}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={cn("font-medium text-foreground/90", superseded && "line-through")}>{n.title ?? n.path}</span>
                  <span className={cn("shrink-0 rounded-full px-2 py-0.5 font-semibold text-[10px] uppercase tracking-wider", superseded ? "bg-del-bg text-del-fg" : n.status === "open" ? "bg-warm-bg text-warm" : "bg-add-bg text-add-fg")}>
                    {superseded ? "superseded" : n.status === "open" ? "open" : "current"}
                  </span>
                </div>
                {(n.effectiveDate || n.owner) && (
                  <div className="mt-0.5 text-muted-foreground">
                    {[n.effectiveDate && `effective ${n.effectiveDate}`, n.owner].filter(Boolean).join(" · ")}
                  </div>
                )}
                {out.map((e) => (
                  <div key={`${e.rel}-${e.to}`} className="mt-1 font-mono text-[11px] text-muted-foreground">
                    <span className={cn(e.rel === "supersedes" ? "text-warm" : "")}>{e.rel}</span> → {byPath.get(e.to)?.title ?? e.to}
                  </div>
                ))}
              </button>
            );
          })}
        </section>
      ))}
    </div>
  );
}

export function storePath(p: string) {
  return p.replace(/^\/mnt\/memory\/[^/]+/, "") || "/";
}

type Node = { name: string; path: string; children: Map<string, Node>; file?: MemoryFile };

function buildTree(files: MemoryFile[]): Node {
  const root: Node = { name: "", path: "", children: new Map() };
  for (const f of files) {
    const parts = f.path.split("/").filter(Boolean);
    let cur = root;
    parts.forEach((part, i) => {
      const path = `${cur.path}/${part}`;
      let next = cur.children.get(part);
      if (!next) {
        next = { name: part, path, children: new Map() };
        cur.children.set(part, next);
      }
      if (i === parts.length - 1) next.file = f;
      cur = next;
    });
  }
  return root;
}

function TreeNodes({ node, hot, changed }: { node: Node; hot: Set<string>; changed: Set<string> }) {
  return (
    <>
      {[...node.children.values()]
        .sort((a, b) => Number(!!a.file) - Number(!!b.file) || a.name.localeCompare(b.name))
        .map((n) =>
          n.file ? (
            <FileTreeFile
              key={`${n.path}-${hot.has(n.path) ? "hot" : ""}`}
              path={n.path}
              name={n.name}
              className={cn(hot.has(n.path) && "mem-flash")}
            >
              <span className="size-4 shrink-0" />
              <FileTreeIcon>
                <FileIcon className={cn("size-4", changed.has(n.path) ? "text-warm" : "text-muted-foreground")} />
              </FileTreeIcon>
              <FileTreeName>{n.name}</FileTreeName>
              <span className={cn("ml-auto pl-2 font-sans text-[11px]", changed.has(n.path) ? "text-warm" : "text-muted-foreground")}>v{n.file.versions}</span>
            </FileTreeFile>
          ) : (
            <FileTreeFolder key={n.path} path={n.path} name={n.name}>
              <TreeNodes node={n} hot={hot} changed={changed} />
            </FileTreeFolder>
          ),
        )}
    </>
  );
}

function Diff({ change }: { change: MemoryChange }) {
  const parts = useMemo(() => diffLines(change.before ?? "", change.after ?? ""), [change]);
  return (
    <div className="overflow-hidden rounded-xl border">
      <div className="flex items-center justify-between gap-2 bg-card px-3 py-2 text-xs">
        <span className="truncate font-mono text-foreground/90">{change.path}</span>
        <span className={cn("shrink-0 rounded-full px-2 py-0.5 font-semibold text-[10px] uppercase tracking-wider", change.operation === "created" ? "bg-add-bg text-add-fg" : change.operation === "deleted" ? "bg-del-bg text-del-fg" : "bg-warm-bg text-warm")}>
          {change.operation === "modified" ? "updated in place" : change.operation}
        </span>
      </div>
      <pre className="max-h-80 overflow-auto py-2 font-mono text-[11.5px] leading-relaxed">
        {parts.map((p, i) =>
          p.value
            .replace(/\n$/, "")
            .split("\n")
            .map((line, j) => (
              <div
                key={`${i}-${j}`}
                className={cn("flex gap-2 pr-3", p.added ? "bg-add-bg text-add-fg" : p.removed ? "bg-del-bg text-del-fg" : "text-muted-foreground")}
              >
                <span aria-hidden="true" className="w-5 shrink-0 select-none text-right opacity-60">{p.added ? "+" : p.removed ? "−" : ""}</span>
                <span className="min-w-0 whitespace-pre-wrap">{line}</span>
              </div>
            )),
        )}
      </pre>
    </div>
  );
}

export function MemoryPanel({
  sessionId,
  liveOps,
  refreshKey,
  running,
  onFileCount,
}: {
  sessionId: string | null;
  liveOps: MemoryOp[];
  refreshKey: number;
  running: boolean;
  onFileCount?: (n: number) => void;
}) {
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState("changes");

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/memory${sessionId ? `?sessionId=${sessionId}` : ""}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Failed to load memory");
      setData(json);
      onFileCount?.(json.files.length);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }, [sessionId, onFileCount]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch on session or refresh change
    load();
  }, [load, refreshKey]);

  // While a turn runs, refresh shortly after each memory write lands.
  const writes = liveOps.filter((o) => o.kind === "write").length;
  useEffect(() => {
    if (!writes) return;
    const t = setTimeout(load, 2500);
    return () => clearTimeout(t);
  }, [writes, load]);

  const hot = useMemo(() => new Set(liveOps.map((o) => storePath(o.path))), [liveOps]);
  const changed = useMemo(() => new Set((data?.changes ?? []).map((c) => c.path)), [data]);
  const tree = useMemo(() => buildTree(data?.files ?? []), [data]);
  const allFolders = useMemo(() => {
    const s = new Set<string>();
    for (const f of data?.files ?? []) {
      const parts = f.path.split("/").filter(Boolean);
      for (let i = 1; i < parts.length; i++) s.add(`/${parts.slice(0, i).join("/")}`);
    }
    return s;
  }, [data]);
  const selectedFile = data?.files.find((f) => f.path === selected);
  const created = data?.changes.filter((c) => c.operation === "created").length ?? 0;
  const updated = data?.changes.filter((c) => c.operation === "modified").length ?? 0;

  return (
    <aside aria-label="Memory store" className="flex h-full min-h-0 flex-col gap-4 border-l bg-panel p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 font-semibold text-sm">
          <BrainIcon className="size-4 text-warm" /> {data?.backend === "second_brain" ? `Second brain · ${data.tenant}` : "Memory"}
        </div>
        <div className="flex items-center gap-2">
          {running ? (
            <span className="flex items-center gap-1.5 text-warm text-xs">
              <span className="size-1.5 animate-pulse rounded-full bg-primary" /> Live
            </span>
          ) : null}
          <Button variant="ghost" size="icon-sm" aria-label="Refresh memory" onClick={load}>
            <RefreshCwIcon className={cn("size-3.5", loading && "animate-spin")} />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { n: updated, l: "updated" },
          { n: created, l: "created" },
          { n: data?.files.length ?? 0, l: "files total" },
        ].map((s) => (
          <div key={s.l} className="rounded-xl border bg-card px-3 py-2.5">
            <div className="font-semibold text-lg tabular-nums">{s.n}</div>
            <div className="text-muted-foreground text-xs">{s.l}</div>
          </div>
        ))}
      </div>

      {error && <p className="rounded-lg border border-destructive/40 bg-del-bg p-3 text-del-fg text-xs">{error}</p>}

      <Tabs value={tab} onValueChange={setTab} className="flex min-h-0 flex-1 flex-col">
        <TabsList className="w-full">
          <TabsTrigger value="changes">This session</TabsTrigger>
          <TabsTrigger value="files">All files</TabsTrigger>
          {data?.graph ? <TabsTrigger value="graph">Graph</TabsTrigger> : null}
        </TabsList>
        <TabsContent value="changes" className="mt-3 flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto">
          {!sessionId ? (
            <p className="text-muted-foreground text-sm leading-relaxed">Start a session to see what the agent decides to remember, update or forget. Changes show here as diffs.</p>
          ) : data && data.changes.length === 0 ? (
            running ? <Shimmer className="text-sm">Waiting for the first memory write</Shimmer> : <p className="text-muted-foreground text-sm">No memory changes in this session.</p>
          ) : (
            data?.changes.map((c) => <Diff key={c.memoryId} change={c} />)
          )}
        </TabsContent>
        {data?.graph ? (
          <TabsContent value="graph" className="mt-3 flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto">
            {data.graph.nodes.length === 0 ? (
              <p className="text-muted-foreground text-sm">The second brain is empty.</p>
            ) : (
              <BrainGraph graph={data.graph} hot={hot} onSelect={(p) => { setSelected(p); setTab("files"); }} />
            )}
          </TabsContent>
        ) : null}
        <TabsContent value="files" className="mt-3 flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto">
          {data && data.files.length === 0 ? (
            <p className="text-muted-foreground text-sm">The memory store is empty.</p>
          ) : (
            <FileTree key={[...allFolders].join("|")} defaultExpanded={allFolders} selectedPath={selected} onSelect={setSelected} className="font-mono text-[12.5px]">
              <TreeNodes node={tree} hot={hot} changed={changed} />
            </FileTree>
          )}
          {selectedFile && (
            <div className="rounded-xl border">
              <div className="border-b bg-card px-3 py-2 font-mono text-xs">{selectedFile.path}</div>
              <pre className="max-h-96 overflow-auto whitespace-pre-wrap p-3 font-mono text-[11.5px] text-muted-foreground leading-relaxed">{selectedFile.content}</pre>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </aside>
  );
}
