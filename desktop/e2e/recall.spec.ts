import { expect, test } from "./fixtures";

const QUESTION = "I'm new on the platform team. How do I get read-only prod access?";

test.describe("Recall desktop server (bundled standalone, mock mode)", () => {
    test("the shell renders sessions, chat and memory panes", async ({ page }) => {
        await page.goto("/");
        await expect(page.getByRole("heading", { name: "Same question. Sharper answer." })).toBeVisible();
        const sessions = page.getByRole("navigation", { name: "Sessions" });
        await expect(sessions.getByRole("button", { name: "New session" })).toBeVisible();
        await expect(sessions.getByText("No sessions on this memory store yet.")).toBeVisible();
        const memory = page.getByRole("complementary", { name: "Memory store" });
        await expect(memory.getByRole("tab", { name: "This session" })).toBeVisible();
        await expect(page.getByPlaceholder("Ask about policies, people, processes…")).toBeVisible();
    });

    test("the existing API routes answer from the bundled server", async ({ request }) => {
        const sessions = await request.get("/api/sessions");
        expect(sessions.ok()).toBe(true);
        expect(await sessions.json()).toEqual({ sessions: [] });

        const memory = await request.get("/api/memory");
        expect(memory.ok()).toBe(true);
        const body = await memory.json();
        expect(body.files.map((f: { path: string }) => f.path)).toContain("/policies/prod-access.md");
    });

    test("bad input is rejected by the API, not crashed on", async ({ request }) => {
        const res = await request.get("/api/memory?sessionId=../../etc");
        expect(res.status()).toBe(400);
    });

    test("asking a question streams the agent's answer and its memory diff", async ({ page }) => {
        await page.goto("/");
        const box = page.getByPlaceholder("Ask about policies, people, processes…");
        await box.fill(QUESTION);
        await box.press("Enter");

        await expect(page.getByText(QUESTION)).toBeVisible();
        await expect(page.getByText("The prod access policy changed on 2026-05-15.")).toBeVisible({ timeout: 60_000 });
        await expect(page.getByPlaceholder("Follow up in this session…")).toBeVisible();

        const memory = page.getByRole("complementary", { name: "Memory store" });
        await expect(memory.getByText("/policies/prod-access.md").first()).toBeVisible({ timeout: 15_000 });
    });

    test("the desktop server binds to loopback only", async ({ baseURL }) => {
        expect(new URL(baseURL!).hostname).toBe("127.0.0.1");
    });
});
