/**
 * Drives the REAL desktop app through the Tauri MCP bridge, the same tools an
 * agent (Claude Code with the `tauri` MCP server) uses: connect, read the DOM,
 * type, wait for text, screenshot.
 *
 *   bun run test:mcp            # app already running via `RECALL_MOCK=1 bun run tauri:mcp`
 *   bun run test:mcp --launch   # start it (mock mode), test, stop it
 *   bun run test:mcp --no-ask   # skip asking a question (use with live settings)
 *
 * Exit code 0 means every step passed. A screenshot lands in artifacts/.
 */
import { spawn, type ChildProcess } from "node:child_process";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { jsonOf, looksFailed, retry, textOf, type ToolResult } from "../src/mcp";

const desktopDir = path.resolve(import.meta.dir, "..");
const args = new Set(process.argv.slice(2));
const LAUNCH = args.has("--launch");
const ASK = !args.has("--no-ask");
const BRIDGE_PORT = Number(process.env.RECALL_MCP_PORT ?? 9223);
const QUESTION = "I'm new on the platform team. How do I get read-only prod access?";

function step(msg: string) {
    console.log(`mcp-smoke: ${msg}`);
}
function fail(msg: string): never {
    console.error(`mcp-smoke: FAIL, ${msg}`);
    throw new Error(msg);
}

let app: ChildProcess | undefined;
if (LAUNCH) {
    step("launching `bun run tauri:mcp` in mock mode (first build takes a few minutes)");
    const env = { ...process.env, RECALL_MOCK: "1" };
    // Own process group, so stopping it also stops the tauri CLI and the app,
    // not just the `bun run` wrapper.
    app = spawn("bun", ["run", "tauri:mcp"], { cwd: desktopDir, env, stdio: "inherit", detached: true });
}

async function stopApp() {
    if (!app?.pid) return;
    const exited = new Promise((r) => app!.once("exit", r));
    try {
        process.kill(-app.pid, "SIGTERM");
    } catch {
        return;
    }
    await Promise.race([exited, new Promise((r) => setTimeout(r, 10_000))]);
}

const transport = new StdioClientTransport({
    command: "node",
    args: [path.join(desktopDir, "node_modules/@hypothesi/tauri-mcp-server/dist/index.js")],
    stderr: "ignore",
});
const client = new Client({ name: "recall-mcp-smoke", version: "0.1.0" });

async function call(name: string, a: Record<string, unknown> = {}): Promise<ToolResult> {
    const r = (await client.callTool({ name, arguments: a })) as ToolResult;
    if (looksFailed(r)) throw new Error(`${name}: ${textOf(r).slice(0, 300)}`);
    return r;
}

/**
 * The bridge caps one script run at a few seconds, so a long wait is many
 * short `webview_wait_for` calls rather than one long one.
 */
function waitForText(value: string, timeoutMs: number) {
    return retry(() => call("webview_wait_for", { type: "text", value, timeout: 4_000 }), { timeoutMs, intervalMs: 500 });
}

let code = 0;
try {
    await client.connect(transport);
    const tools = (await client.listTools()).tools.map((t) => t.name);
    for (const t of ["driver_session", "webview_wait_for", "webview_execute_js", "webview_keyboard", "webview_screenshot"]) {
        if (!tools.includes(t)) fail(`tauri MCP server has no ${t} tool`);
    }
    step(`MCP server up with ${tools.length} tools`);

    await retry(() => call("driver_session", { action: "start", port: BRIDGE_PORT }), { timeoutMs: LAUNCH ? 900_000 : 30_000, intervalMs: 3000 });
    step(`connected to the app's bridge on 127.0.0.1:${BRIDGE_PORT}`);

    await waitForText("Same question. Sharper answer.", 240_000);
    step("Recall UI rendered inside the desktop window");

    const state = await call("webview_execute_js", {
        script: "(() => ({ href: location.href, title: document.title, hasPrompt: !!document.querySelector('textarea') }))()",
    });
    const page = jsonOf<{ href: string; title: string; hasPrompt: boolean }>(state);
    if (!page) fail(`could not read page state from: ${textOf(state).slice(0, 300)}`);
    const host = new URL(page.href).hostname;
    if (host !== "127.0.0.1") fail(`window is on ${page.href}, expected the local server on 127.0.0.1`);
    if (!page.hasPrompt) fail("no prompt textarea");
    step(`window is on ${page.href} ("${page.title}")`);

    if (ASK) {
        await call("webview_keyboard", { action: "type", selector: "textarea", text: QUESTION });
        await call("webview_keyboard", { action: "press", key: "Enter" });
        await waitForText("The prod access policy changed on 2026-05-15.", 90_000);
        step("asked a question and the agent's answer streamed in");
        await waitForText("/policies/prod-access.md", 20_000);
        step("memory panel shows the session's memory change");
    }

    const out = path.join(desktopDir, "artifacts");
    mkdirSync(out, { recursive: true });
    const file = path.join(out, "mcp-smoke.png");
    await call("webview_screenshot", { format: "png", filePath: file });
    step(`screenshot saved to ${path.relative(desktopDir, file)}`);
    step("PASS");
} catch (e) {
    code = 1;
    console.error(`mcp-smoke: FAIL, ${e instanceof Error ? e.message : String(e)}`);
} finally {
    await client.callTool({ name: "driver_session", arguments: { action: "stop" } }).catch(() => {});
    await client.close().catch(() => {});
    await stopApp();
}
process.exit(code);
