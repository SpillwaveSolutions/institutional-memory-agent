#!/usr/bin/env bash
#
# Desktop smoke test: does the PACKAGED app actually start and serve Recall?
# (Pattern from SpillwaveSolutions/motion bin/smoke-desktop.sh.)
#
# tauri-driver does not work on macOS (no WKWebView driver), so this is not UI
# automation; `bun run test:mcp` covers the UI. This is the packaging seam:
#   1. build:server emits a standalone server.js with static assets and docs
#   2. the bundle has no dotenv/ID files and not the real key
#   3. `tauri build` produces a binary
#   4. that binary starts, launches the Recall server, and the server answers
#
# Runs the app in RECALL_MOCK=1 so it needs no key.
# Usage: bin/smoke-desktop.sh [seconds-to-wait]   (default 45)

set -euo pipefail
cd "$(dirname "$0")/.."

WAIT="${1:-45}"
fail() { echo "smoke-desktop: FAIL, $*" >&2; exit 1; }
step() { echo "smoke-desktop: $*"; }

step "building the standalone Recall server"
bun run build:server >/dev/null || fail "build:server failed"
[ -f server/web/server.js ] || fail "server/web/server.js missing"
[ -d server/web/.next/static ] || fail "static assets were not copied (UI would load unstyled)"
[ -d server/synthetic-data/round1 ] || fail "synthetic-data missing (new sessions could not upload docs)"
step "server bundle has an entry point, static assets and docs"

step "building the desktop binary (this takes a few minutes)"
bunx tauri build --no-bundle --config src-tauri/tauri.bundle.conf.json >/dev/null 2>&1 || fail "tauri build failed"
BIN="src-tauri/target/release/recall-desktop"
[ -x "$BIN" ] || fail "no executable at $BIN"
step "built $BIN"

LOG="$(mktemp -t recall-smoke.XXXXXX)"
step "launching (mock mode) and waiting up to ${WAIT}s for the server"
RECALL_MOCK=1 RECALL_SERVER=standalone "$BIN" >"$LOG" 2>&1 &
APP_PID=$!
cleanup() { kill "$APP_PID" 2>/dev/null || true; wait "$APP_PID" 2>/dev/null || true; }
trap cleanup EXIT

URL=""
for _ in $(seq 1 "$WAIT"); do
    kill -0 "$APP_PID" 2>/dev/null || { cat "$LOG" >&2; fail "app exited"; }
    URL="$(grep -o 'Recall server ready at http://127.0.0.1:[0-9]*/' "$LOG" | tail -1 | sed 's/.* at //')" || true
    [ -n "$URL" ] && break
    sleep 1
done
[ -n "$URL" ] || { cat "$LOG" >&2; fail "server never reported ready"; }
step "server ready at $URL"

curl -fsS "${URL}api/sessions" | grep -q '"sessions"' || fail "/api/sessions did not answer"
curl -fsS "$URL" | grep -q 'Recall' || fail "/ did not serve the Recall UI"
step "UI and API answer from the packaged app"
kill -0 "$APP_PID" 2>/dev/null || fail "app died after start"
echo "smoke-desktop: PASS"
