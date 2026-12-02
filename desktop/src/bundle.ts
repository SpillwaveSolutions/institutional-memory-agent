/**
 * Helpers for `scripts/build-server.ts`: where Next's standalone output lives,
 * and the check that the bundle we ship carries no secrets.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

/** Next writes standalone output relative to `outputFileTracingRoot` (the repo root). */
export function standaloneLayout(webDir: string, outDir: string) {
  const next = path.join(webDir, ".next");
  return {
    standalone: path.join(next, "standalone"),
    staticSrc: path.join(next, "static"),
    publicSrc: path.join(webDir, "public"),
    /** The directory the app runs `node server.js` in. */
    serverDir: path.join(outDir, "web"),
    staticDest: path.join(outDir, "web", ".next", "static"),
    publicDest: path.join(outDir, "web", "public"),
  };
}

/** Files that must never ship: dotenv files (except examples), the agent ID files, keys. */
export function isSecretFileName(name: string): boolean {
  if (name === ".env.example") return false;
  if (name === ".env" || name.startsWith(".env.")) return true;
  if ([".agent_id", ".environment_id", ".memory_store_id"].includes(name)) return true;
  return name.endsWith(".pem");
}

function* walk(dir: string): Generator<string> {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(p);
    else if (entry.isFile()) yield p;
  }
}

const MAX_SCAN_BYTES = 8 * 1024 * 1024;

/**
 * Lists every problem in `dir`: secret-looking file names, and any file that
 * contains one of `secrets` verbatim (e.g. the real API key, if known).
 */
export function findSecretLeaks(dir: string, secrets: string[]): string[] {
  const needles = secrets.map((s) => s.trim()).filter((s) => s.length >= 8);
  const problems: string[] = [];
  for (const file of walk(dir)) {
    const rel = path.relative(dir, file);
    if (isSecretFileName(path.basename(file))) problems.push(`secret file: ${rel}`);
    if (needles.length === 0 || statSync(file).size > MAX_SCAN_BYTES) continue;
    const text = readFileSync(file, "latin1");
    if (needles.some((n) => text.includes(n))) problems.push(`contains a secret value: ${rel}`);
  }
  return problems;
}

/** Reads one KEY from dotenv text, for finding the key to scan for. */
export function readDotenvValue(text: string, key: string): string | undefined {
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim().replace(/^export\s+/, "");
    if (!line.startsWith(`${key}=`)) continue;
    let v = line.slice(key.length + 1).trim();
    if (v.length >= 2 && (v[0] === '"' || v[0] === "'") && v.endsWith(v[0]!)) v = v.slice(1, -1);
    return v || undefined;
  }
  return undefined;
}
