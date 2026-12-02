//! Recall desktop: a Tauri shell around the existing Recall web app.
//!
//! On launch the app resolves the Anthropic key and agent IDs (see `config`),
//! starts the Recall Next.js server on a free 127.0.0.1 port (see `server`),
//! shows a local splash page while it boots, then points the window at it.
//! The UI and its `/api/*` routes are the same code Vercel deploys; nothing
//! is duplicated here.

pub mod config;
pub mod server;

use std::path::PathBuf;
use std::sync::Mutex;
use std::time::Duration;

use tauri::{Manager, RunEvent, Url, WebviewWindow, WebviewWindowBuilder};
use tauri_plugin_opener::OpenerExt;

use server::{Mode, ServerProcess};

/// `next dev` compiles on first request, so give it longer than the bundle.
const DEV_READY_TIMEOUT: Duration = Duration::from_secs(180);
const STANDALONE_READY_TIMEOUT: Duration = Duration::from_secs(60);

#[derive(Default)]
struct AppState {
    server: Mutex<Option<ServerProcess>>,
    /// Shown on the splash page when it (re)loads.
    error: Mutex<Option<String>>,
}

/// Picks how to run the server.
///
/// `RECALL_SERVER=dev|standalone` forces a mode. Otherwise debug builds use
/// `next dev` from the checkout and release builds use the bundled server.
pub fn choose_mode(
    server_env: Option<&str>,
    debug: bool,
    bundled_server: Option<PathBuf>,
    repo_web_dir: PathBuf,
) -> Result<Mode, String> {
    let want_dev = match server_env {
        Some("dev") => true,
        Some("standalone") => false,
        Some(other) => return Err(format!("RECALL_SERVER must be dev or standalone, not {other:?}")),
        None => debug,
    };
    if want_dev {
        return Ok(Mode::Dev { web_dir: repo_web_dir });
    }
    match bundled_server {
        Some(dir) if dir.join("server.js").is_file() => Ok(Mode::Standalone { server_dir: dir }),
        _ => Err("The bundled Recall server is missing. Run `bun run build:server` in desktop/.".into()),
    }
}

fn repo_root() -> PathBuf {
    PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("..").join("..")
}

fn bundled_server_dir(app: &tauri::AppHandle) -> Option<PathBuf> {
    let from_resources = app
        .path()
        .resource_dir()
        .ok()
        .map(|d| d.join("server").join("web"))
        .filter(|d| d.join("server.js").is_file());
    // Debug builds also accept the copy `build:server` leaves in desktop/server.
    from_resources.or_else(|| {
        cfg!(debug_assertions)
            .then(|| PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("..").join("server").join("web"))
    })
}

fn show_error(window: &WebviewWindow, state: &AppState, message: String) {
    log::error!("{message}");
    *state.error.lock().unwrap() = Some(message.clone());
    let js = format!(
        "window.recallError && window.recallError({})",
        serde_json::to_string(&message).unwrap_or_default()
    );
    let _ = window.eval(&js);
}

/// Loopback and Tauri's own origins stay in the window; anything else opens
/// in the default browser.
pub fn is_internal(url: &Url) -> bool {
    match url.scheme() {
        "tauri" | "asset" | "ipc" | "data" | "about" => true,
        "http" | "https" => matches!(
            url.host_str(),
            Some("127.0.0.1" | "localhost" | "tauri.localhost" | "ipc.localhost")
        ),
        _ => false,
    }
}

fn boot(app: tauri::AppHandle, window: WebviewWindow) {
    let state = app.state::<AppState>();
    let settings = config::load();
    log::info!("Recall settings:\n{}", settings.describe());

    let missing = settings.missing();
    if !missing.is_empty() {
        let file = config::default_config_file(&|k| std::env::var(k).ok())
            .map(|p| p.display().to_string())
            .unwrap_or_else(|| "~/.config/recall/config.env".into());
        show_error(
            &window,
            &state,
            format!(
                "Missing {}. Set them in the environment or in {file} (see desktop/README.md). Set RECALL_MOCK=1 for the offline demo.",
                missing.join(", ")
            ),
        );
        return;
    }

    let mode = match choose_mode(
        std::env::var("RECALL_SERVER").ok().as_deref(),
        cfg!(debug_assertions),
        bundled_server_dir(&app),
        std::env::var("RECALL_WEB_DIR").map(PathBuf::from).unwrap_or_else(|_| repo_root().join("web")),
    ) {
        Ok(m) => m,
        Err(e) => return show_error(&window, &state, e),
    };
    let Some(node) = server::find_node() else {
        return show_error(
            &window,
            &state,
            "Node.js was not found. Install it (brew install node) or set RECALL_NODE to its path.".into(),
        );
    };
    log::info!("Starting Recall server: {mode:?} with {}", node.display());

    let mut proc = match ServerProcess::start(&mode, &node, &settings) {
        Ok(p) => p,
        Err(e) => return show_error(&window, &state, e),
    };
    let timeout = match mode {
        Mode::Dev { .. } => DEV_READY_TIMEOUT,
        Mode::Standalone { .. } => STANDALONE_READY_TIMEOUT,
    };
    let ready = proc.wait_ready(timeout);
    let port = proc.port;
    *state.server.lock().unwrap() = Some(proc);
    if let Err(e) = ready {
        return show_error(&window, &state, e);
    }

    let url = server::url(port);
    log::info!("Recall server ready at {url}");
    match Url::parse(&url) {
        Ok(u) => {
            if let Err(e) = window.navigate(u) {
                show_error(&window, &state, format!("Could not open {url}: {e}"));
            }
        }
        Err(e) => show_error(&window, &state, format!("Bad server URL {url}: {e}")),
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let app = tauri::Builder::default()
        .plugin(
            tauri_plugin_log::Builder::default()
                .level(log::LevelFilter::Info)
                .build(),
        )
        .plugin(tauri_plugin_opener::init())
        .manage(AppState::default())
        .setup(|app| {
            // Agent-driving MCP bridge, only with `--features mcp-bridge` (see
            // `bun run tauri:mcp`). Its capability is added here, not in
            // capabilities/: tauri-build checks that directory against the
            // compiled plugins, so a static file naming mcp-bridge:default
            // breaks every build with the feature off. Bound to 127.0.0.1
            // because it can drive the app.
            #[cfg(feature = "mcp-bridge")]
            {
                app.handle()
                    .add_capability(include_str!("../mcp-bridge.capability.json"))?;
                app.handle().plugin(
                    tauri_plugin_mcp_bridge::Builder::new()
                        .bind_address("127.0.0.1")
                        .build(),
                )?;
            }

            let config = app
                .config()
                .app
                .windows
                .iter()
                .find(|w| w.label == "main")
                .cloned()
                .ok_or("no main window in tauri.conf.json")?;
            let handle = app.handle().clone();
            let window = WebviewWindowBuilder::from_config(app.handle(), &config)?
                .on_navigation(move |url| {
                    if is_internal(url) {
                        return true;
                    }
                    let _ = handle.opener().open_url(url.as_str(), None::<&str>);
                    false
                })
                .on_page_load(|w, payload| {
                    if payload.event() != tauri::webview::PageLoadEvent::Finished {
                        return;
                    }
                    let state = w.app_handle().state::<AppState>();
                    let pending = state.error.lock().unwrap().clone();
                    if let Some(msg) = pending {
                        let js = format!(
                            "window.recallError && window.recallError({})",
                            serde_json::to_string(&msg).unwrap_or_default()
                        );
                        let _ = w.eval(&js);
                    }
                })
                .build()?;

            let handle = app.handle().clone();
            std::thread::spawn(move || boot(handle, window));
            Ok(())
        })
        .build(tauri::generate_context!())
        .expect("error while building Recall");

    app.run(|handle, event| {
        if let RunEvent::Exit = event {
            if let Some(mut p) = handle.state::<AppState>().server.lock().unwrap().take() {
                p.stop();
            }
        }
    });
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn debug_defaults_to_next_dev() {
        let m = choose_mode(None, true, None, PathBuf::from("/repo/web")).unwrap();
        assert_eq!(m, Mode::Dev { web_dir: PathBuf::from("/repo/web") });
    }

    #[test]
    fn release_uses_the_bundled_server() {
        let tmp = tempfile::tempdir().unwrap();
        std::fs::write(tmp.path().join("server.js"), "").unwrap();
        let m = choose_mode(None, false, Some(tmp.path().to_path_buf()), PathBuf::from("/repo/web")).unwrap();
        assert_eq!(m, Mode::Standalone { server_dir: tmp.path().to_path_buf() });
    }

    #[test]
    fn release_without_a_bundle_is_a_clear_error() {
        let tmp = tempfile::tempdir().unwrap();
        let err = choose_mode(None, false, Some(tmp.path().to_path_buf()), PathBuf::from("/r")).unwrap_err();
        assert!(err.contains("build:server"));
        assert!(choose_mode(None, false, None, PathBuf::from("/r")).is_err());
    }

    #[test]
    fn env_override_wins_and_is_validated() {
        let m = choose_mode(Some("dev"), false, None, PathBuf::from("/repo/web")).unwrap();
        assert!(matches!(m, Mode::Dev { .. }));
        assert!(choose_mode(Some("standalone"), true, None, PathBuf::from("/r")).is_err());
        assert!(choose_mode(Some("prod"), true, None, PathBuf::from("/r")).is_err());
    }

    #[test]
    fn only_local_origins_stay_in_the_window() {
        let ok = ["tauri://localhost/index.html", "http://127.0.0.1:5123/", "http://localhost:3000/api", "http://tauri.localhost/"];
        for u in ok {
            assert!(is_internal(&Url::parse(u).unwrap()), "{u}");
        }
        let ext = ["https://github.com/vercel/ai-elements", "https://platform.claude.com/", "file:///etc/passwd", "http://127.0.0.2.evil.com/"];
        for u in ext {
            assert!(!is_internal(&Url::parse(u).unwrap()), "{u}");
        }
    }
}
