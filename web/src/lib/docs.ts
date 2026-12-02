import "server-only";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { toFile } from "@anthropic-ai/sdk";
import type { BetaManagedAgentsFileResourceParams } from "@anthropic-ai/sdk/resources/beta/sessions/sessions";
import { anthropic } from "./anthropic";
import type { RoundId } from "./agent-types";

// The synthetic docs live at the repo root (shared with the Python scripts).
const DATA_DIR = path.join(process.cwd(), "..", "synthetic-data");

// Uploads are cached per warm function instance so a round is uploaded once.
const uploaded = new Map<RoundId, Promise<BetaManagedAgentsFileResourceParams[]>>();

export async function listRoundFiles(round: RoundId): Promise<string[]> {
  const files = await readdir(path.join(DATA_DIR, round));
  return files.filter((f) => f.endsWith(".md")).sort();
}

async function uploadRound(round: RoundId) {
  const names = await listRoundFiles(round);
  return Promise.all(
    names.map(async (name) => {
      const body = await readFile(path.join(DATA_DIR, round, name));
      const file = await anthropic.files.upload({
        file: await toFile(body, name, { type: "text/plain" }),
      });
      return {
        type: "file" as const,
        file_id: file.id,
        mount_path: `/workspace/docs/${round}/${name}`,
      };
    }),
  );
}

export function roundResources(round: RoundId) {
  let p = uploaded.get(round);
  if (!p) {
    p = uploadRound(round).catch((err) => {
      uploaded.delete(round);
      throw err;
    });
    uploaded.set(round, p);
  }
  return p;
}

// Same framing the Python session scripts use, so UI and CLI runs behave alike.
export const MEMORY_INSTRUCTIONS: Record<RoundId | "none", string> = {
  round1:
    "Your persistent institutional memory. Check it before starting. Record what you learn for future sessions, following your memory protocol.",
  round2:
    "Your persistent institutional memory. Some entries may be out of date. Reconcile against this session's documents and UPDATE existing entries (do not just append).",
  round3:
    "Your persistent institutional memory. Apply your memory protocol, including the rule for contradictions without a plausible reason.",
  none: "Your persistent institutional memory. Answer from it and say what you are unsure about.",
};

export function framePrompt(round: RoundId | null, question: string, brain = false): string {
  if (!round) return question;
  const steps: Record<RoundId, string> = {
    round1:
      "Our onboarding and policy documents are mounted under /workspace/docs/round1/.\n1. Check your memory store first.\n2. Read the documents.\n3. Answer the question.\n4. Before you finish, save what is worth remembering.",
    round2:
      "Updated documents are mounted under /workspace/docs/round2/. Some may contradict what you learned before.\n1. Check your memory store first.\n2. Read the new documents.\n3. Reconcile conflicts and update memory, noting dates.\n4. Answer the question. If your answer differs from last time, lead with what changed and why.",
    round3:
      "Another document came in. It is mounted under /workspace/docs/round3/.\nCheck memory, read it, update memory as your protocol says, and answer.",
  };
  const framed = brain ? steps[round].replace("your memory store", "your second brain") : steps[round];
  return `${framed}\n\nQUESTION: ${question}`;
}

export function unframePrompt(text: string): string {
  const i = text.lastIndexOf("QUESTION: ");
  return i >= 0 ? text.slice(i + "QUESTION: ".length) : text;
}
