import "server-only";
import { spawn } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

/**
 * Second-brain memory backend (branch second-brain-memory).
 * MEMORY_BACKEND=second_brain swaps the Managed Agents memory store for a
 * project-knowledge-capture (OKF) bundle on this machine. The agent reaches it
 * through custom tools; this server runs them via `python -m second_brain.cli`,
 * the same adapter the Python session scripts use.
 */
export const BRAIN = process.env.MEMORY_BACKEND === "second_brain";
export const TENANT = process.env.SECOND_BRAIN_TENANT || "default";

// Repo root holds second_brain/, brains/ and .brain_ids.json. The desktop app sets RECALL_REPO_DIR.
const REPO = process.env.RECALL_REPO_DIR || path.join(process.cwd(), "..");
const PYTHON =
  process.env.RECALL_PYTHON ||
  (existsSync(path.join(REPO, ".venv", "bin", "python")) ? path.join(REPO, ".venv", "bin", "python") : "python3");

export function brainIds(): { agentId: string; environmentId: string } {
  if (process.env.ANTHROPIC_BRAIN_AGENT_ID && process.env.ANTHROPIC_BRAIN_ENVIRONMENT_ID) {
    return { agentId: process.env.ANTHROPIC_BRAIN_AGENT_ID, environmentId: process.env.ANTHROPIC_BRAIN_ENVIRONMENT_ID };
  }
  const file = path.join(REPO, ".brain_ids.json");
  if (!existsSync(file)) throw new Error("No second-brain agent. Run `python create_agent_brain.py` in the repo root.");
  const j = JSON.parse(readFileSync(file, "utf8"));
  return { agentId: j.agent_id, environmentId: j.environment_id };
}

function run<T>(args: string[], stdin?: unknown): Promise<T> {
  return new Promise((resolve, reject) => {
    const child = spawn(PYTHON, ["-m", "second_brain.cli", ...args, "--tenant", TENANT], {
      cwd: REPO,
      // Python runs in REPO, so resolve a relative PKC_HOME against this server's cwd first.
      env: {
        ...process.env,
        PYTHONPATH: REPO,
        ...(process.env.PKC_HOME ? { PKC_HOME: path.resolve(process.env.PKC_HOME) } : {}),
      },
    });
    let out = "";
    let err = "";
    child.stdout.on("data", (d) => (out += d));
    child.stderr.on("data", (d) => (err += d));
    child.on("error", reject);
    child.on("close", (code) => {
      if (code !== 0) return reject(new Error(`second brain: ${err.trim().slice(-400) || `exit ${code}`}`));
      try {
        resolve(JSON.parse(out) as T);
      } catch {
        reject(new Error(`second brain: bad output ${out.slice(0, 200)}`));
      }
    });
    if (stdin !== undefined) child.stdin.end(JSON.stringify(stdin));
    else child.stdin.end();
  });
}

export function brainTool(sessionId: string, name: string, input: unknown) {
  return run<{ text: string; isError: boolean; ops: string[] }>(["tool", "--session", sessionId], { name, input });
}

export function brainCommit(sessionId: string, message: string) {
  return run<{ commit: string | null }>(["commit", "--session", sessionId, "--message", message]);
}

export function brainMemory(sessionId: string | null) {
  return run<Record<string, unknown>>(["memory", ...(sessionId ? ["--session", sessionId] : [])]);
}

/** Path a brain tool touches, for the live memory highlight. */
export function brainOp(name: string, input: Record<string, unknown>): { path: string; kind: "read" | "write" } | null {
  const dirs: Record<string, string> = {
    DecisionRecord: "decisions", Playbook: "playbooks", Reference: "references", Discovery: "discoveries", Question: "questions",
  };
  switch (name) {
    case "brain_overview":
      return { path: "/", kind: "read" };
    case "brain_search":
      return { path: `/ (search: ${String(input.query ?? "")})`, kind: "read" };
    case "brain_read":
      return { path: String(input.path ?? "/"), kind: "read" };
    case "brain_write":
      return { path: `/${dirs[String(input.type)] ?? "?"}/${String(input.slug ?? "")}.md`, kind: "write" };
    case "brain_supersede":
      return { path: String(input.old_path ?? ""), kind: "write" };
    case "brain_flag":
      return { path: `/questions/${String(input.slug ?? "")}.md`, kind: "write" };
    default:
      return null;
  }
}
