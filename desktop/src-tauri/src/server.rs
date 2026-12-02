//! Runs the existing Recall Next.js app (`web/`) as a local server bound to
//! 127.0.0.1, so the desktop window uses exactly the same `/api/*` routes the
//! Vercel deploy uses.
//!
//! * Debug builds run `next dev` straight from the repo's `web/` directory.
//! * Release builds run the `output: "standalone"` server bundled as a Tauri
//!   resource (`server/web/server.js`, built by `bun run build:server`).
//!
//! Either way the server needs a Node.js runtime on the machine.

use std::io::{Read, Write};
use std::net::{Ipv4Addr, SocketAddrV4, TcpListener, TcpStream};
use std::path::{Path, PathBuf};
use std::process::{Child, Command, Stdio};
use std::time::{Duration, Instant};

use crate::config::Settings;

pub const HOST: &str = "127.0.0.1";

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum Mode {
    /// `next dev` from the repo's `web/` directory.
    Dev { web_dir: PathBuf },
    /// The standalone bundle: `server_dir` holds `server.js`.
    Standalone { server_dir: PathBuf },
}

/// Places GUI apps on macOS do not have on PATH but Node usually lives.
pub const EXTRA_BIN_DIRS: [&str; 3] = ["/opt/homebrew/bin", "/usr/local/bin", "/usr/bin"];

/// First match for `name`: an explicit override, then each PATH entry, then
/// `extra_dirs`. `exists` is injected so tests need no real files.
pub fn find_executable(
    name: &str,
    override_path: Option<String>,
    path_var: Option<String>,
    extra_dirs: &[&str],
    exists: &dyn Fn(&Path) -> bool,
) -> Option<PathBuf> {
    if let Some(p) = override_path.filter(|p| !p.is_empty()) {
        let p = PathBuf::from(p);
        return exists(&p).then_some(p);
    }
    let from_path = path_var
        .map(|v| std::env::split_paths(&v).collect::<Vec<_>>())
        .unwrap_or_default();
    from_path
        .into_iter()
        .chain(extra_dirs.iter().map(PathBuf::from))
        .map(|d| d.join(name))
        .find(|p| exists(p))
}

pub fn find_node() -> Option<PathBuf> {
    find_executable(
        "node",
        std::env::var("RECALL_NODE").ok(),
        std::env::var("PATH").ok(),
        &EXTRA_BIN_DIRS,
        &|p| p.is_file(),
    )
}

/// Asks the OS for a free loopback port.
pub fn free_port() -> std::io::Result<u16> {
    let l = TcpListener::bind(SocketAddrV4::new(Ipv4Addr::LOCALHOST, 0))?;
    Ok(l.local_addr()?.port())
}

pub fn url(port: u16) -> String {
    format!("http://{HOST}:{port}/")
}

/// Preloaded into the server's main Node process. If the desktop app dies
/// without a clean exit (SIGKILL, crash, a test harness killing it), the
/// server is reparented to launchd/init (ppid 1); it then stops its whole
/// process group, so no orphaned `next` server keeps holding the key.
pub const WATCHDOG: &str = "data:text/javascript,setInterval(()=>{if(process.ppid===1){try{process.kill(-process.pid,%22SIGTERM%22)}catch{}process.exit(0)}},1000).unref();";

/// Builds the server command without starting it.
pub fn command(mode: &Mode, node: &Path, port: u16, settings: &Settings) -> Command {
    let mut cmd = Command::new(node);
    cmd.args(["--import", WATCHDOG]);
    match mode {
        Mode::Dev { web_dir } => {
            cmd.arg(web_dir.join("node_modules/next/dist/bin/next"))
                .args(["dev", "--port", &port.to_string(), "--hostname", HOST])
                .current_dir(web_dir);
        }
        Mode::Standalone { server_dir } => {
            cmd.arg(server_dir.join("server.js")).current_dir(server_dir);
        }
    }
    // The standalone server reads PORT/HOSTNAME; `next dev` takes the flags above.
    cmd.env("PORT", port.to_string())
        .env("HOSTNAME", HOST)
        .env("RECALL_DESKTOP", "1")
        .env("NEXT_TELEMETRY_DISABLED", "1");
    if let Some(dir) = node.parent() {
        // npm-installed tools spawned by Next resolve `node` from PATH.
        let path = std::env::var("PATH").unwrap_or_default();
        cmd.env("PATH", format!("{}:{path}", dir.display()));
    }
    for (k, v) in settings.child_env() {
        cmd.env(k, v);
    }
    cmd.stdin(Stdio::null());
    #[cfg(unix)]
    {
        use std::os::unix::process::CommandExt;
        // Own process group, so shutdown also stops Next's worker processes.
        cmd.process_group(0);
    }
    cmd
}

/// One HTTP probe. Ready means the server answered with any non-5xx status.
pub fn probe(port: u16) -> bool {
    let addr = SocketAddrV4::new(Ipv4Addr::LOCALHOST, port);
    let Ok(mut s) = TcpStream::connect_timeout(&addr.into(), Duration::from_millis(500)) else {
        return false;
    };
    let _ = s.set_read_timeout(Some(Duration::from_secs(30)));
    let req = format!("GET / HTTP/1.0\r\nHost: {HOST}:{port}\r\n\r\n");
    if s.write_all(req.as_bytes()).is_err() {
        return false;
    }
    let mut buf = [0u8; 32];
    let Ok(n) = s.read(&mut buf) else { return false };
    status_ok(&buf[..n])
}

/// Parses an HTTP status line and accepts 1xx-4xx.
pub fn status_ok(head: &[u8]) -> bool {
    let text = String::from_utf8_lossy(head);
    let mut parts = text.split_whitespace();
    match (parts.next(), parts.next().and_then(|c| c.parse::<u16>().ok())) {
        (Some(v), Some(code)) if v.starts_with("HTTP/") => code < 500,
        _ => false,
    }
}

pub struct ServerProcess {
    pub child: Child,
    pub port: u16,
}

impl ServerProcess {
    pub fn start(mode: &Mode, node: &Path, settings: &Settings) -> Result<Self, String> {
        let port = free_port().map_err(|e| format!("No free port: {e}"))?;
        let child = command(mode, node, port, settings)
            .spawn()
            .map_err(|e| format!("Could not start the Recall server with {}: {e}", node.display()))?;
        Ok(Self { child, port })
    }

    /// Polls until the server answers, the process exits, or `timeout` passes.
    pub fn wait_ready(&mut self, timeout: Duration) -> Result<(), String> {
        let start = Instant::now();
        while start.elapsed() < timeout {
            if let Ok(Some(status)) = self.child.try_wait() {
                return Err(format!("The Recall server exited early ({status})."));
            }
            if probe(self.port) {
                return Ok(());
            }
            std::thread::sleep(Duration::from_millis(250));
        }
        Err(format!("The Recall server did not answer within {}s.", timeout.as_secs()))
    }

    pub fn stop(&mut self) {
        #[cfg(unix)]
        unsafe {
            // Negative pid: signal the whole process group created in `command`.
            libc::kill(-(self.child.id() as i32), libc::SIGTERM);
        }
        #[cfg(not(unix))]
        let _ = self.child.kill();
        let deadline = Instant::now() + Duration::from_secs(3);
        while Instant::now() < deadline {
            if let Ok(Some(_)) = self.child.try_wait() {
                return;
            }
            std::thread::sleep(Duration::from_millis(50));
        }
        let _ = self.child.kill();
        let _ = self.child.wait();
    }
}

impl Drop for ServerProcess {
    fn drop(&mut self) {
        if let Ok(None) = self.child.try_wait() {
            self.stop();
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::config::{resolve, Sources, API_KEY, MOCK};
    use std::collections::HashSet;
    use std::ffi::OsStr;

    #[test]
    fn finds_node_in_override_then_path_then_extras() {
        let have: HashSet<PathBuf> =
            ["/opt/homebrew/bin/node", "/custom/node", "/a/node"].iter().map(PathBuf::from).collect();
        let exists = |p: &Path| have.contains(p);

        let found = find_executable("node", Some("/custom/node".into()), Some("/a".into()), &EXTRA_BIN_DIRS, &exists);
        assert_eq!(found, Some(PathBuf::from("/custom/node")));

        let found = find_executable("node", None, Some("/x:/a".into()), &EXTRA_BIN_DIRS, &exists);
        assert_eq!(found, Some(PathBuf::from("/a/node")));

        // Finder-launched apps get a minimal PATH; Homebrew's node is still found.
        let found = find_executable("node", None, Some("/usr/bin:/bin".into()), &EXTRA_BIN_DIRS, &exists);
        assert_eq!(found, Some(PathBuf::from("/opt/homebrew/bin/node")));

        // A bad override is an error, not a silent fallback to some other node.
        let found = find_executable("node", Some("/missing/node".into()), Some("/a".into()), &EXTRA_BIN_DIRS, &exists);
        assert_eq!(found, None);
    }

    /// Starts a real Node process with the watchdog, orphans it by killing its
    /// parent shell, and checks it exits on its own.
    #[cfg(unix)]
    #[test]
    fn watchdog_stops_an_orphaned_server() {
        let Some(node) = find_node() else {
            eprintln!("skipping: node not installed");
            return;
        };
        let tmp = tempfile::tempdir().unwrap();
        let pid_file = tmp.path().join("pid");
        let script = format!(
            "require('fs').writeFileSync({:?}, String(process.pid)); setInterval(()=>{{}}, 1000);",
            pid_file.display().to_string()
        );
        // sh starts node in the background and exits, orphaning it at once.
        let status = Command::new("sh")
            .arg("-c")
            .arg(format!(
                "{} --import '{}' -e \"$0\" >/dev/null 2>&1 &",
                node.display(),
                WATCHDOG
            ))
            .arg(&script)
            .status()
            .unwrap();
        assert!(status.success());
        let deadline = Instant::now() + Duration::from_secs(10);
        let pid = loop {
            if let Ok(p) = std::fs::read_to_string(&pid_file) {
                if let Ok(p) = p.trim().parse::<i32>() {
                    break p;
                }
            }
            assert!(Instant::now() < deadline, "orphan never started");
            std::thread::sleep(Duration::from_millis(100));
        };
        let deadline = Instant::now() + Duration::from_secs(10);
        while unsafe { libc::kill(pid, 0) } == 0 {
            assert!(Instant::now() < deadline, "orphaned server {pid} is still running");
            std::thread::sleep(Duration::from_millis(200));
        }
    }

    #[test]
    fn free_port_is_bindable() {
        let p = free_port().unwrap();
        assert!(p > 0);
        TcpListener::bind(("127.0.0.1", p)).unwrap();
    }

    #[test]
    fn status_line_parsing() {
        assert!(status_ok(b"HTTP/1.1 200 OK\r\n"));
        assert!(status_ok(b"HTTP/1.1 404 Not Found"));
        assert!(!status_ok(b"HTTP/1.1 500 Internal"));
        assert!(!status_ok(b"garbage"));
        assert!(!status_ok(b""));
    }

    #[test]
    fn probe_is_false_when_nothing_listens() {
        let p = free_port().unwrap();
        assert!(!probe(p));
    }

    #[test]
    fn probe_accepts_a_real_http_answer() {
        let l = TcpListener::bind("127.0.0.1:0").unwrap();
        let port = l.local_addr().unwrap().port();
        let h = std::thread::spawn(move || {
            let (mut s, _) = l.accept().unwrap();
            let mut buf = [0u8; 256];
            let _ = s.read(&mut buf);
            s.write_all(b"HTTP/1.1 200 OK\r\nContent-Length: 0\r\n\r\n").unwrap();
        });
        assert!(probe(port));
        h.join().unwrap();
    }

    fn settings() -> Settings {
        let env = |k: &str| match k {
            API_KEY => Some("sk-test".to_string()),
            MOCK => Some("1".to_string()),
            _ => None,
        };
        resolve(&Sources { env: &env, config_file: None, repo_dirs: vec![] })
    }

    fn env_of(cmd: &Command, key: &str) -> Option<String> {
        cmd.get_envs()
            .find(|(k, _)| *k == OsStr::new(key))
            .and_then(|(_, v)| v.map(|v| v.to_string_lossy().into_owned()))
    }

    #[test]
    fn standalone_command_binds_loopback_and_passes_settings() {
        let mode = Mode::Standalone { server_dir: PathBuf::from("/app/server/web") };
        let cmd = command(&mode, Path::new("/opt/homebrew/bin/node"), 4321, &settings());
        assert_eq!(cmd.get_program(), "/opt/homebrew/bin/node");
        let args: Vec<_> = cmd.get_args().collect();
        assert_eq!(args, vec![OsStr::new("--import"), OsStr::new(WATCHDOG), OsStr::new("/app/server/web/server.js")]);
        assert_eq!(cmd.get_current_dir(), Some(Path::new("/app/server/web")));
        assert_eq!(env_of(&cmd, "PORT").as_deref(), Some("4321"));
        assert_eq!(env_of(&cmd, "HOSTNAME").as_deref(), Some("127.0.0.1"));
        assert_eq!(env_of(&cmd, "ANTHROPIC_API_KEY").as_deref(), Some("sk-test"));
        assert_eq!(env_of(&cmd, "RECALL_MOCK").as_deref(), Some("1"));
        assert!(env_of(&cmd, "PATH").unwrap().starts_with("/opt/homebrew/bin:"));
    }

    #[test]
    fn dev_command_runs_next_dev_from_web_dir() {
        let mode = Mode::Dev { web_dir: PathBuf::from("/repo/web") };
        let cmd = command(&mode, Path::new("/usr/local/bin/node"), 5555, &settings());
        let args: Vec<String> = cmd.get_args().map(|a| a.to_string_lossy().into_owned()).collect();
        assert_eq!(
            args[2..],
            ["/repo/web/node_modules/next/dist/bin/next", "dev", "--port", "5555", "--hostname", "127.0.0.1"]
        );
        assert_eq!(cmd.get_current_dir(), Some(Path::new("/repo/web")));
    }
}
