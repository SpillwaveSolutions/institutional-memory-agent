/**
 * Runs the bundled server exactly as the desktop app does, for Playwright.
 * Builds it first if desktop/server is missing. Uses RECALL_MOCK=1 so E2E is
 * offline and free; set RECALL_E2E_LIVE=1 to use real settings from the env.
 */
import { existsSync } from "node:fs";
import path from "node:path";

const desktopDir = path.resolve(import.meta.dir, "..");
const serverDir = path.join(desktopDir, "server", "web");
const port = process.env.RECALL_E2E_PORT ?? "3217";

if (!existsSync(path.join(serverDir, "server.js")) || process.env.RECALL_E2E_REBUILD === "1") {
  const b = Bun.spawnSync(["bun", "run", "build:server"], { cwd: desktopDir, stdout: "inherit", stderr: "inherit" });
  if (b.exitCode !== 0) process.exit(b.exitCode ?? 1);
}

const env: Record<string, string> = { ...(process.env as Record<string, string>), PORT: port, HOSTNAME: "127.0.0.1", RECALL_DESKTOP: "1" };
if (process.env.RECALL_E2E_LIVE !== "1") {
  for (const k of Object.keys(env)) if (k.startsWith("ANTHROPIC_")) delete env[k];
  env.RECALL_MOCK = "1";
}
const child = Bun.spawn(["node", "server.js"], { cwd: serverDir, env, stdout: "inherit", stderr: "inherit" });
for (const sig of ["SIGINT", "SIGTERM"] as const) process.on(sig, () => child.kill());
process.exit(await child.exited);
