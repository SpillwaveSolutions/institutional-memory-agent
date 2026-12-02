import "server-only";
import Anthropic from "@anthropic-ai/sdk";

let client: Anthropic | undefined;
/** Created on first use so a missing key surfaces as a JSON error, not a module crash. */
export const anthropic = new Proxy({} as Anthropic, {
  get(_t, prop) {
    client ??= new Anthropic();
    return Reflect.get(client, prop, client);
  },
});

function required(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env var ${name}. See web/README.md.`);
  return v;
}

export const ids = {
  get agentId() {
    return required("ANTHROPIC_AGENT_ID");
  },
  get environmentId() {
    return required("ANTHROPIC_ENVIRONMENT_ID");
  },
  get memoryStoreId() {
    return required("ANTHROPIC_MEMORY_STORE_ID");
  },
};

export const MEMORY_MOUNT = "/mnt/memory";
