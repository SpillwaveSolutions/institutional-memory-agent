/**
 * Builds the Recall web app (../web) as a standalone Next.js server and copies
 * it to desktop/server, which tauri.conf.json bundles as a resource.
 *
 * Fails if the copied bundle contains a dotenv/ID file or the real API key.
 */
import { cpSync, existsSync, readFileSync, rmSync } from "node:fs";
import path from "node:path";
import { findSecretLeaks, readDotenvValue, standaloneLayout } from "../src/bundle";

const desktopDir = path.resolve(import.meta.dir, "..");
const repoDir = path.resolve(desktopDir, "..");
const webDir = path.join(repoDir, "web");
const outDir = path.join(desktopDir, "server");
const layout = standaloneLayout(webDir, outDir);

function step(msg: string) {
  console.log(`build:server: ${msg}`);
}

if (!existsSync(path.join(webDir, "node_modules"))) {
  step("installing web/ dependencies");
  const ci = Bun.spawnSync(["npm", "ci"], { cwd: webDir, stdout: "inherit", stderr: "inherit" });
  if (ci.exitCode !== 0) process.exit(ci.exitCode ?? 1);
}

step("next build (output: standalone)");
// Build without any Anthropic settings in the environment: the server reads
// them at runtime from the env the desktop app passes in, never at build time.
const env: Record<string, string> = { ...process.env, RECALL_STANDALONE: "1", NEXT_TELEMETRY_DISABLED: "1" } as Record<string, string>;
for (const k of Object.keys(env)) if (k.startsWith("ANTHROPIC_")) delete env[k];
const build = Bun.spawnSync(["npm", "run", "build"], { cwd: webDir, env, stdout: "inherit", stderr: "inherit" });
if (build.exitCode !== 0) process.exit(build.exitCode ?? 1);

step(`copying to ${path.relative(repoDir, outDir)}`);
rmSync(outDir, { recursive: true, force: true });
cpSync(layout.standalone, outDir, { recursive: true, verbatimSymlinks: true });
cpSync(layout.staticSrc, layout.staticDest, { recursive: true });
if (existsSync(layout.publicSrc)) cpSync(layout.publicSrc, layout.publicDest, { recursive: true });
if (!existsSync(path.join(layout.serverDir, "server.js"))) {
  console.error("build:server: FAIL, no server.js in the standalone output");
  process.exit(1);
}
if (!existsSync(path.join(outDir, "synthetic-data"))) {
  console.error("build:server: FAIL, synthetic-data was not traced into the bundle");
  process.exit(1);
}

const secrets: string[] = [];
for (const k of ["ANTHROPIC_API_KEY"]) {
  if (process.env[k]) secrets.push(process.env[k]!);
  for (const f of [path.join(repoDir, ".env"), path.join(webDir, ".env.local")]) {
    if (existsSync(f)) {
      const v = readDotenvValue(readFileSync(f, "utf8"), k);
      if (v) secrets.push(v);
    }
  }
}
const leaks = findSecretLeaks(outDir, secrets);
if (leaks.length) {
  console.error(`build:server: FAIL, the bundle would ship secrets:\n  ${leaks.join("\n  ")}`);
  rmSync(outDir, { recursive: true, force: true });
  process.exit(1);
}
step(`OK (secret scan clean${secrets.length ? ", checked for the real key" : ""})`);
