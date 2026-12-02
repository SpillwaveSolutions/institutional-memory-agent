/**
 * The gate every E2E spec inherits (same contract as motion's e2e/fixtures.ts).
 *
 * Import `test` from here, never from "@playwright/test" directly. A test
 * fails if the page produced a console error, an uncaught exception, a
 * request that failed at the transport level, or any response >= 400.
 * Playwright's `requestfailed` does not fire for 4xx/5xx, so responses are
 * watched separately.
 */
import { test as base, expect } from "@playwright/test";

class PageGuard {
    readonly violations: string[] = [];
    readonly warnings: string[] = [];
    private allowed: RegExp[] = [];

    /** Opt one test out of one expected violation. Keep the pattern tight. */
    allow(pattern: RegExp): void {
        this.allowed.push(pattern);
    }

    record(violation: string): void {
        this.violations.push(violation);
    }

    unexpected(): string[] {
        return this.violations.filter((v) => !this.allowed.some((p) => p.test(v)));
    }
}

export const test = base.extend<{ guard: PageGuard }>({
    guard: [
        async ({ page }, use) => {
            const guard = new PageGuard();
            page.on("console", (msg) => {
                if (msg.type() === "error") guard.record(`console.error: ${msg.text()}`);
                else if (msg.type() === "warning") guard.warnings.push(msg.text());
            });
            page.on("pageerror", (err) => guard.record(`uncaught exception: ${err.message}`));
            page.on("requestfailed", (req) => {
                const why = req.failure()?.errorText ?? "unknown";
                // Navigating away aborts in-flight streams; that is not a defect.
                if (why.includes("ERR_ABORTED") || why.includes("cancelled")) return;
                guard.record(`request failed: ${req.method()} ${req.url()} -- ${why}`);
            });
            page.on("response", (res) => {
                if (res.status() >= 400) guard.record(`HTTP ${res.status()}: ${res.request().method()} ${res.url()}`);
            });

            await use(guard);

            const unexpected = guard.unexpected();
            expect(unexpected, `Page produced ${unexpected.length} unexpected error(s):\n  ${unexpected.join("\n  ")}`).toEqual([]);
        },
        { auto: true },
    ],
});

export { expect } from "@playwright/test";
