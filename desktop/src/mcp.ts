/**
 * Small helpers for driving the desktop app through the Tauri MCP bridge
 * (@hypothesi/tauri-mcp-server), used by scripts/mcp-smoke.ts.
 */

export type ToolContent = { type: string; text?: string; data?: string; mimeType?: string };
export type ToolResult = { content?: ToolContent[]; isError?: boolean };

/** All text parts of a tool result, joined. */
export function textOf(result: ToolResult): string {
    return (result.content ?? [])
        .filter((c) => c.type === "text" && typeof c.text === "string")
        .map((c) => c.text)
        .join("\n");
}

/** The bridge reports some failures as text rather than isError. */
export function looksFailed(result: ToolResult): boolean {
    if (result.isError) return true;
    return /^(error|failed)\b/i.test(textOf(result).trim());
}

/**
 * Parses the JSON object a `webview_execute_js` call returned, if any. The
 * server wraps it with an optional warning and a "[Executed in window: main]"
 * footer, so take the span from the first "{" to the last "}".
 */
export function jsonOf<T = unknown>(result: ToolResult): T | undefined {
    const text = textOf(result);
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    if (start < 0 || end < start) return undefined;
    try {
        return JSON.parse(text.slice(start, end + 1)) as T;
    } catch {
        return undefined;
    }
}

/** Retries `fn` until it resolves, or rethrows the last error after `timeoutMs`. */
export async function retry<T>(
    fn: () => Promise<T>,
    { timeoutMs, intervalMs = 1000, now = Date.now, sleep = (ms: number) => new Promise((r) => setTimeout(r, ms)) }: {
        timeoutMs: number;
        intervalMs?: number;
        now?: () => number;
        sleep?: (ms: number) => Promise<unknown>;
    },
): Promise<T> {
    const deadline = now() + timeoutMs;
    let last: unknown;
    for (;;) {
        try {
            return await fn();
        } catch (e) {
            last = e;
        }
        if (now() >= deadline) throw last;
        await sleep(intervalMs);
    }
}
