import { afterEach, describe, expect, test } from "bun:test";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { findSecretLeaks, isSecretFileName, readDotenvValue, standaloneLayout } from "./bundle";

let dirs: string[] = [];
function tmp(): string {
  const d = mkdtempSync(path.join(tmpdir(), "recall-bundle-"));
  dirs.push(d);
  return d;
}
afterEach(() => {
  for (const d of dirs) rmSync(d, { recursive: true, force: true });
  dirs = [];
});

describe("standaloneLayout", () => {
  test("serves from <out>/web with static and public copied beside server.js", () => {
    const l = standaloneLayout("/repo/web", "/repo/desktop/server");
    expect(l.standalone).toBe("/repo/web/.next/standalone");
    expect(l.serverDir).toBe("/repo/desktop/server/web");
    expect(l.staticDest).toBe("/repo/desktop/server/web/.next/static");
    expect(l.publicDest).toBe("/repo/desktop/server/web/public");
  });
});

describe("isSecretFileName", () => {
  test.each([".env", ".env.local", ".env.production", ".agent_id", ".memory_store_id", "key.pem"])("%s is secret", (n) => {
    expect(isSecretFileName(n)).toBe(true);
  });
  test.each([".env.example", "server.js", "env.ts", "package.json"])("%s is fine", (n) => {
    expect(isSecretFileName(n)).toBe(false);
  });
});

describe("findSecretLeaks", () => {
  test("a clean bundle passes", () => {
    const d = tmp();
    mkdirSync(path.join(d, "web"));
    writeFileSync(path.join(d, "web", "server.js"), "console.log('hi')");
    writeFileSync(path.join(d, "web", ".env.example"), "ANTHROPIC_API_KEY=");
    expect(findSecretLeaks(d, ["sk-ant-real-key-123"])).toEqual([]);
  });

  test("flags dotenv files and files containing the key", () => {
    const d = tmp();
    mkdirSync(path.join(d, "web", "chunks"), { recursive: true });
    writeFileSync(path.join(d, "web", ".env.local"), "X=1");
    writeFileSync(path.join(d, "web", "chunks", "a.js"), 'const k="sk-ant-real-key-123"');
    const problems = findSecretLeaks(d, ["sk-ant-real-key-123"]);
    expect(problems).toContain("secret file: web/.env.local");
    expect(problems).toContain("contains a secret value: web/chunks/a.js");
  });

  test("ignores short or empty needles so it cannot match everything", () => {
    const d = tmp();
    writeFileSync(path.join(d, "a.js"), "abc");
    expect(findSecretLeaks(d, ["", "  ", "abc"])).toEqual([]);
  });
});

describe("readDotenvValue", () => {
  test("reads quoted, exported and plain values", () => {
    expect(readDotenvValue('A=1\nexport ANTHROPIC_API_KEY="sk-x"\n', "ANTHROPIC_API_KEY")).toBe("sk-x");
    expect(readDotenvValue("ANTHROPIC_API_KEY=sk-y", "ANTHROPIC_API_KEY")).toBe("sk-y");
    expect(readDotenvValue("ANTHROPIC_API_KEY=", "ANTHROPIC_API_KEY")).toBeUndefined();
    expect(readDotenvValue("OTHER=1", "ANTHROPIC_API_KEY")).toBeUndefined();
  });
});
