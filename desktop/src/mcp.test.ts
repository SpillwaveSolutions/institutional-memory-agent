import { describe, expect, test } from "bun:test";
import { jsonOf, looksFailed, retry, textOf } from "./mcp";

describe("tool result helpers", () => {
    test("textOf joins only text parts", () => {
        expect(textOf({ content: [{ type: "text", text: "a" }, { type: "image", data: "x" }, { type: "text", text: "b" }] })).toBe("a\nb");
        expect(textOf({})).toBe("");
    });

    test("looksFailed catches isError and error text", () => {
        expect(looksFailed({ isError: true, content: [] })).toBe(true);
        expect(looksFailed({ content: [{ type: "text", text: "Error: no session" }] })).toBe(true);
        expect(looksFailed({ content: [{ type: "text", text: "Found 1 element" }] })).toBe(false);
    });

    test("jsonOf parses a JSON payload after a prefix", () => {
        expect(jsonOf({ content: [{ type: "text", text: 'Result: {"href":"http://127.0.0.1:1/"}' }] })).toEqual({ href: "http://127.0.0.1:1/" });
        expect(jsonOf({ content: [{ type: "text", text: "no json" }] })).toBeUndefined();
    });

    test("jsonOf ignores the server's window footer and warning prefix", () => {
        const text = '⚠️ two windows\n\n{"href":"http://127.0.0.1:5/","hasPrompt":true}\n\n[Executed in window: main]';
        expect(jsonOf({ content: [{ type: "text", text }] })).toEqual({ href: "http://127.0.0.1:5/", hasPrompt: true });
    });
});

describe("retry", () => {
    test("returns once fn succeeds", async () => {
        let n = 0;
        const v = await retry(async () => {
            if (++n < 3) throw new Error("not yet");
            return n;
        }, { timeoutMs: 10_000, sleep: async () => {} });
        expect(v).toBe(3);
    });

    test("rethrows the last error after the deadline", async () => {
        let t = 0;
        const p = retry(async () => {
            throw new Error(`fail at ${t}`);
        }, { timeoutMs: 3, now: () => t, sleep: async () => { t += 1; } });
        await expect(p).rejects.toThrow("fail at 3");
    });
});
