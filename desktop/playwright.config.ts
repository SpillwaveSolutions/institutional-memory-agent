import { defineConfig, devices } from "@playwright/test";

const PORT = process.env.RECALL_E2E_PORT ?? "3217";

/**
 * E2E for Recall desktop, following SpillwaveSolutions/motion.
 *
 * `webServer` boots the same standalone server the packaged app runs
 * (desktop/server/web/server.js), in RECALL_MOCK=1 mode so the suite is
 * offline and costs nothing. There is no separate "test build" that could
 * drift from what ships.
 */
export default defineConfig({
    testDir: "./e2e",
    workers: 1,
    fullyParallel: false,
    forbidOnly: !!process.env["CI"],
    retries: 0,
    reporter: process.env["CI"] ? [["html"], ["list"]] : [["list"]],
    use: {
        baseURL: `http://127.0.0.1:${PORT}`,
        viewport: { width: 1440, height: 900 },
        trace: "retain-on-failure",
        screenshot: "only-on-failure",
    },
    projects: [
        {
            name: "chromium",
            use: {
                ...devices["Desktop Chrome"],
                viewport: { width: 1440, height: 900 },
                // Locally: drive the installed Google Chrome, no browser download.
                ...(process.env["CI"] ? {} : { channel: "chrome" as const }),
            },
        },
    ],
    webServer: {
        command: "bun run scripts/serve-standalone.ts",
        url: `http://127.0.0.1:${PORT}`,
        reuseExistingServer: false,
        timeout: 300_000,
        env: { RECALL_E2E_PORT: PORT },
    },
});
