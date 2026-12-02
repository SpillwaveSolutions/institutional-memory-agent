# Recall desktop (Tauri)

A native macOS/Windows/Linux app for the Institutional Memory Agent. It runs the
existing Recall web app (`../web`) unchanged: the UI and its `/api/*` routes are
the same code Vercel deploys. Tauri adds the native window, a local server
launcher, and key handling.

## How it works

```
Recall.app (Tauri, Rust)
 ├─ resolves ANTHROPIC_API_KEY + agent/environment/memory-store IDs (src-tauri/src/config.rs)
 ├─ spawns the Recall Next.js server on a free 127.0.0.1 port (src-tauri/src/server.rs)
 │    debug build   → `next dev` from ../web
 │    release build → bundled `output: "standalone"` server (Tauri resource server/,
│                    added by src-tauri/tauri.bundle.conf.json so dev builds don't need it)
 ├─ shows a local splash page (ui/index.html) until the server answers
 └─ points the window at http://127.0.0.1:<port>/  → /api/chat, /api/sessions, /api/memory
```

* The key is **never bundled**. `build:server` builds with no `ANTHROPIC_*` vars
  and fails if the bundle contains a dotenv/ID file or the real key.
* The key reaches only the local server process, as an environment variable.
  The webview never sees it. The server binds to 127.0.0.1 only.
* Links to other sites open in the default browser, not inside the app.
* The server needs **Node.js** on the machine (`brew install node`). Finder
  launches get a minimal PATH, so the app also looks in `/opt/homebrew/bin` and
  `/usr/local/bin`; set `RECALL_NODE` to override.

## Configure the key and IDs

First non-empty value wins, per key:

1. Environment: `ANTHROPIC_API_KEY`, `ANTHROPIC_AGENT_ID`,
   `ANTHROPIC_ENVIRONMENT_ID`, `ANTHROPIC_MEMORY_STORE_ID`, `RECALL_MOCK`.
2. `~/.config/recall/config.env` (or `$RECALL_CONFIG`), dotenv format:
   ```
   ANTHROPIC_API_KEY=sk-ant-...
   ANTHROPIC_AGENT_ID=agent_...
   ANTHROPIC_ENVIRONMENT_ID=env_...
   ANTHROPIC_MEMORY_STORE_ID=memstore_...
   ```
3. A repo checkout, `$RECALL_REPO_DIR` (debug builds also try this checkout):
   `.env` plus the `.agent_id`, `.environment_id`, `.memory_store_id` files that
   `python create_agent.py` writes.

`RECALL_MOCK=1` runs the scripted offline session (no key, no API calls). If a
required value is missing, the splash page says which one and where to put it.

## Run it

```bash
cd desktop
bun install
cd ../web && npm ci && cd ../desktop

RECALL_REPO_DIR=/path/to/checkout/with/.env bun run dev   # debug app, next dev inside
RECALL_MOCK=1 bun run dev                                 # offline demo
bun run build                                             # Recall.app / .dmg in src-tauri/target/release/bundle
```

## Tests

Same layout as [SpillwaveSolutions/motion](https://github.com/SpillwaveSolutions/motion).

| Command | What it covers |
|---|---|
| `bun run verify` | typecheck, unit, Rust, E2E, in order. Run before handing over |
| `bun run typecheck` | `tsc --noEmit`, strict |
| `bun run test` | bun unit tests in `src/` (bundle secret scan, MCP helpers) |
| `bun run test:rust` | `cargo test --lib`: key/ID resolution order, server command, readiness probe, mode choice, navigation guard |
| `bun run test:e2e` | Playwright against the **bundled standalone server** in mock mode. `e2e/fixtures.ts` fails any test that logs a console error, throws, or gets a response >= 400 |
| `bun run test:mcp` | drives the **real desktop window** through the Tauri MCP bridge (below) |
| `bun run smoke:desktop` | release binary starts, launches its server, UI and API answer |

### Driving the app with MCP (agent testing)

`bun run tauri:mcp` is `tauri dev` plus `tauri-plugin-mcp-bridge` (Cargo feature
`mcp-bridge`, bound to 127.0.0.1, first free port from 9223). Release builds
never include it. `withGlobalTauri` is on only through
`src-tauri/tauri.mcp.conf.json`, and the bridge's capability (with the
127.0.0.1 remote origin the UI runs on) is added at runtime from
`src-tauri/mcp-bridge.capability.json`.

* Scripted: `RECALL_MOCK=1 bun run tauri:mcp` in one terminal, then
  `bun run test:mcp` (or `bun run test:mcp --launch` to do both). It connects,
  checks the window is on the local server, types a question, waits for the
  answer and the memory diff, and saves `artifacts/mcp-smoke.png`.
* Interactive: create `desktop/.mcp.json` (git-ignored) with
  `{"mcpServers":{"tauri":{"command":"npx","args":["-y","@hypothesi/tauri-mcp-server@0.12.0"]}}}`,
  start Claude Code in `desktop/` after the app is running, and use the `tauri`
  tools (`driver_session`, `webview_screenshot`, `webview_dom_snapshot`,
  `webview_keyboard`, ...). Keep the bridge crate and npm server on the same
  minor (0.12).
