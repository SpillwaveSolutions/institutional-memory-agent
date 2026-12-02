"""
Local web page for the Institutional Memory Agent.

    python web/server.py            # then open http://127.0.0.1:8765

Two modes, chosen automatically:
- Recorded: no API key or no .agent_id on this machine. The page shows the run
  saved in outputs/ and says so. Nothing is sent to the API.
- Live: ANTHROPIC_API_KEY is in .env and create_agent.py has been run here. The
  page can run session 1, session 2, or a free question against the same agent
  and memory store, and read the memory store live.

The server only listens on 127.0.0.1. It never prints or returns the key.
"""
from __future__ import annotations

import json
import os
import subprocess
import sys
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
os.chdir(ROOT)

from env_setup import load_env  # noqa: E402

HOST = "127.0.0.1"
PORT = int(os.environ.get("PORT", "8765"))
OUT = ROOT / "outputs"
ID_FILES = (".agent_id", ".environment_id", ".memory_store_id")
MAX_QUESTION_CHARS = 2000

RUNS = {
    "session1": ["run_session_1.py"],
    "session2": ["run_session_2.py"],
    "ask": ["web/ask.py"],
}
run_lock = threading.Lock()  # one session at a time: they share one memory store


def has_key() -> bool:
    load_env()
    key = os.environ.get("ANTHROPIC_API_KEY", "").strip()
    return bool(key) and not key.startswith("sk-ant-...") and key != "sk-ant-"


def has_ids() -> bool:
    return all((ROOT / name).exists() for name in ID_FILES)


def read_text(path: Path) -> str | None:
    return path.read_text() if path.exists() else None


def read_json(path: Path):
    if not path.exists():
        return None
    try:
        return json.loads(path.read_text())
    except json.JSONDecodeError:
        return None


def answer_only(text: str | None) -> str | None:
    """outputs/<label>.txt has a header, then '--- ANSWER ---', then the answer."""
    if text is None:
        return None
    marker = "--- ANSWER ---"
    return text.split(marker, 1)[1].strip() if marker in text else text.strip()


def recorded_commit() -> str:
    try:
        out = subprocess.run(
            ["git", "log", "-1", "--format=%h %cd", "--date=format:%Y-%m-%d %H:%M", "--", "outputs"],
            cwd=ROOT, capture_output=True, text=True, timeout=5,
        )
        return out.stdout.strip()
    except (OSError, subprocess.SubprocessError):
        return ""


def state() -> dict:
    sessions = {}
    for label in ("session1", "session2", "ask"):
        sessions[label] = {
            "answer": answer_only(read_text(OUT / f"{label}.txt")),
            "metrics": read_json(OUT / f"metrics_{label}.json"),
            "memory": read_json(OUT / f"memory_after_{label}.json"),
        }
    return {
        "live": has_key() and has_ids(),
        "has_key": has_key(),
        "has_ids": has_ids(),
        "recorded_commit": recorded_commit(),
        "sessions": sessions,
    }


def live_memory() -> dict:
    from anthropic import Anthropic

    from common import require_ids, snapshot_memory

    return snapshot_memory(Anthropic(), require_ids()["memory_store_id"])


class Handler(BaseHTTPRequestHandler):
    def log_message(self, fmt, *args):  # quiet, and never logs query strings
        return

    def send_json(self, payload: dict, status: int = 200) -> None:
        body = json.dumps(payload).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self) -> None:
        url = urlparse(self.path)
        if url.path == "/":
            body = (ROOT / "web" / "index.html").read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(body)
        elif url.path == "/api/state":
            self.send_json(state())
        elif url.path == "/api/memory":
            if not (has_key() and has_ids()):
                self.send_json({"error": "Live memory needs the API key and the agent IDs on this machine."}, 409)
                return
            try:
                self.send_json({"memory": live_memory()})
            except Exception as exc:  # report the API failure to the page, do not crash the server
                self.send_json({"error": f"{type(exc).__name__}: {exc}"}, 502)
        else:
            self.send_json({"error": "not found"}, 404)

    def do_POST(self) -> None:
        url = urlparse(self.path)
        if url.path != "/api/run":
            self.send_json({"error": "not found"}, 404)
            return
        which = parse_qs(url.query).get("which", [""])[0]
        if which not in RUNS:
            self.send_json({"error": f"Unknown run '{which}'."}, 400)
            return
        length = int(self.headers.get("Content-Length") or 0)
        try:
            body = json.loads(self.rfile.read(length) or b"{}")
        except json.JSONDecodeError:
            self.send_json({"error": "Body must be JSON."}, 400)
            return
        question = str(body.get("question", "")).strip()
        if which == "ask" and not question:
            self.send_json({"error": "Type a question first."}, 400)
            return
        if len(question) > MAX_QUESTION_CHARS:
            self.send_json({"error": f"Question is over {MAX_QUESTION_CHARS} characters."}, 400)
            return
        if not has_key():
            self.send_json({"error": "No API key on this machine. Put ANTHROPIC_API_KEY in .env to run live."}, 409)
            return
        if not has_ids():
            self.send_json({"error": "No agent on this machine. Run python create_agent.py first."}, 409)
            return
        if not run_lock.acquire(blocking=False):
            self.send_json({"error": "A session is already running. Wait for it to finish."}, 409)
            return
        try:
            self.stream_run(which, question)
        finally:
            run_lock.release()

    def stream_run(self, which: str, question: str) -> None:
        """Run the session script and stream its console output as plain text."""
        cmd = [sys.executable, "-u", *RUNS[which]]
        if which == "ask":
            cmd.append(question)
        self.send_response(200)
        self.send_header("Content-Type", "text/plain; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Accel-Buffering", "no")
        self.end_headers()
        proc = subprocess.Popen(cmd, cwd=ROOT, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, bufsize=1)
        try:
            for line in proc.stdout:
                self.wfile.write(line.encode())
                self.wfile.flush()
            code = proc.wait()
            self.wfile.write(f"\n[exit {code}]\n".encode())
            self.wfile.flush()
        except (BrokenPipeError, ConnectionResetError):
            proc.terminate()  # the browser tab closed; stop the session script
        finally:
            if proc.poll() is None:
                proc.wait()


def main() -> None:
    server = ThreadingHTTPServer((HOST, PORT), Handler)
    mode = "LIVE" if (has_key() and has_ids()) else "RECORDED (no key or no agent IDs here)"
    print(f"Institutional Memory Agent page: http://{HOST}:{PORT}   mode: {mode}", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
