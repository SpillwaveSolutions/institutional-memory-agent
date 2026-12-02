//! Where the desktop app gets its Anthropic key and agent IDs.
//!
//! The key is never bundled. It is resolved at launch, in this order (first
//! non-empty value wins, per key):
//!
//! 1. the process environment (`ANTHROPIC_API_KEY=... open Recall.app` or a shell launch);
//! 2. a local config file: `$RECALL_CONFIG`, else `~/.config/recall/config.env`;
//! 3. a repo checkout: `$RECALL_REPO_DIR` (debug builds also try the checkout the
//!    app was compiled from). Its `.env` supplies any key, and `.agent_id`,
//!    `.environment_id`, `.memory_store_id` supply the three IDs, exactly as the
//!    Python scripts and `web/README.md` use them.
//!
//! The values are handed only to the local Next.js server process as environment
//! variables. They never reach the webview.

use std::collections::BTreeMap;
use std::fs;
use std::path::{Path, PathBuf};

pub const API_KEY: &str = "ANTHROPIC_API_KEY";
pub const AGENT_ID: &str = "ANTHROPIC_AGENT_ID";
pub const ENVIRONMENT_ID: &str = "ANTHROPIC_ENVIRONMENT_ID";
pub const MEMORY_STORE_ID: &str = "ANTHROPIC_MEMORY_STORE_ID";
pub const MOCK: &str = "RECALL_MOCK";
/// `second_brain` swaps the memory store for a local brain; the server reads `.brain_ids.json`.
pub const MEMORY_BACKEND: &str = "MEMORY_BACKEND";

/// Every setting the Recall server reads.
pub const KEYS: [&str; 6] = [API_KEY, AGENT_ID, ENVIRONMENT_ID, MEMORY_STORE_ID, MOCK, MEMORY_BACKEND];
/// Required unless `RECALL_MOCK=1`.
pub const REQUIRED: [&str; 4] = [API_KEY, AGENT_ID, ENVIRONMENT_ID, MEMORY_STORE_ID];

/// The one-ID-per-file layout `create_agent.py` writes at the repo root.
const ID_FILES: [(&str, &str); 3] = [
    (AGENT_ID, ".agent_id"),
    (ENVIRONMENT_ID, ".environment_id"),
    (MEMORY_STORE_ID, ".memory_store_id"),
];

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Setting {
    pub value: String,
    /// Human-readable origin, e.g. "environment" or a file path. Safe to log.
    pub source: String,
}

#[derive(Debug, Default, Clone)]
pub struct Settings {
    values: BTreeMap<String, Setting>,
}

impl Settings {
    pub fn get(&self, key: &str) -> Option<&str> {
        self.values.get(key).map(|s| s.value.as_str())
    }

    pub fn source(&self, key: &str) -> Option<&str> {
        self.values.get(key).map(|s| s.source.as_str())
    }

    pub fn mock(&self) -> bool {
        self.get(MOCK) == Some("1")
    }

    /// Required keys that are still unset. Empty in mock mode.
    pub fn missing(&self) -> Vec<&'static str> {
        if self.mock() {
            return Vec::new();
        }
        if self.get(MEMORY_BACKEND) == Some("second_brain") {
            return [API_KEY].into_iter().filter(|k| self.get(k).is_none()).collect();
        }
        REQUIRED.iter().copied().filter(|k| self.get(k).is_none()).collect()
    }

    /// The variables to pass to the server process.
    pub fn child_env(&self) -> Vec<(String, String)> {
        self.values
            .iter()
            .map(|(k, s)| (k.clone(), s.value.clone()))
            .collect()
    }

    /// One line per key naming where it came from. Never includes a value.
    pub fn describe(&self) -> String {
        KEYS.iter()
            .map(|k| match self.source(k) {
                Some(src) => format!("{k}: set ({src})"),
                None => format!("{k}: not set"),
            })
            .collect::<Vec<_>>()
            .join("\n")
    }

    fn offer(&mut self, key: &str, value: &str, source: &str) {
        let value = value.trim();
        if value.is_empty() || self.values.contains_key(key) {
            return;
        }
        self.values.insert(
            key.to_string(),
            Setting { value: value.to_string(), source: source.to_string() },
        );
    }
}

/// Parses dotenv-style text: `KEY=value`, optional `export `, `#` comments,
/// optional single or double quotes. Unknown lines are skipped.
pub fn parse_env_file(text: &str) -> BTreeMap<String, String> {
    let mut out = BTreeMap::new();
    for raw in text.lines() {
        let line = raw.trim();
        if line.is_empty() || line.starts_with('#') {
            continue;
        }
        let line = line.strip_prefix("export ").unwrap_or(line);
        let Some((k, v)) = line.split_once('=') else { continue };
        let key = k.trim();
        if key.is_empty() || !key.chars().all(|c| c.is_ascii_alphanumeric() || c == '_') {
            continue;
        }
        let mut val = v.trim();
        let quoted = val.len() >= 2
            && ((val.starts_with('"') && val.ends_with('"'))
                || (val.starts_with('\'') && val.ends_with('\'')));
        if quoted {
            val = &val[1..val.len() - 1];
        } else if let Some(i) = val.find(" #") {
            val = val[..i].trim_end();
        }
        out.insert(key.to_string(), val.to_string());
    }
    out
}

/// Inputs for [`resolve`], kept explicit so tests do not touch the real
/// environment or home directory.
pub struct Sources<'a> {
    pub env: &'a dyn Fn(&str) -> Option<String>,
    pub config_file: Option<PathBuf>,
    pub repo_dirs: Vec<PathBuf>,
}

pub fn resolve(src: &Sources) -> Settings {
    let mut s = Settings::default();

    for key in KEYS {
        if let Some(v) = (src.env)(key) {
            s.offer(key, &v, "environment");
        }
    }

    if let Some(path) = &src.config_file {
        if let Ok(text) = fs::read_to_string(path) {
            let parsed = parse_env_file(&text);
            for key in KEYS {
                if let Some(v) = parsed.get(key) {
                    s.offer(key, v, &path.display().to_string());
                }
            }
        }
    }

    for dir in &src.repo_dirs {
        let env_path = dir.join(".env");
        if let Ok(text) = fs::read_to_string(&env_path) {
            let parsed = parse_env_file(&text);
            for key in KEYS {
                if let Some(v) = parsed.get(key) {
                    s.offer(key, v, &env_path.display().to_string());
                }
            }
        }
        for (key, file) in ID_FILES {
            let p = dir.join(file);
            if let Ok(text) = fs::read_to_string(&p) {
                s.offer(key, &text, &p.display().to_string());
            }
        }
    }

    s
}

/// `$RECALL_CONFIG`, else `~/.config/recall/config.env`.
pub fn default_config_file(env: &dyn Fn(&str) -> Option<String>) -> Option<PathBuf> {
    if let Some(p) = env("RECALL_CONFIG").filter(|p| !p.is_empty()) {
        return Some(PathBuf::from(p));
    }
    env("HOME")
        .filter(|h| !h.is_empty())
        .map(|h| Path::new(&h).join(".config").join("recall").join("config.env"))
}

/// `$RECALL_REPO_DIR`, then (debug builds only) the checkout this crate was
/// compiled from, which is `desktop/src-tauri/../..`.
pub fn default_repo_dirs(env: &dyn Fn(&str) -> Option<String>) -> Vec<PathBuf> {
    let mut dirs = Vec::new();
    if let Some(p) = env("RECALL_REPO_DIR").filter(|p| !p.is_empty()) {
        dirs.push(PathBuf::from(p));
    }
    if cfg!(debug_assertions) {
        dirs.push(Path::new(env!("CARGO_MANIFEST_DIR")).join("..").join(".."));
    }
    dirs
}

/// Resolve from the real process environment and filesystem.
pub fn load() -> Settings {
    let env = |k: &str| std::env::var(k).ok();
    resolve(&Sources {
        env: &env,
        config_file: default_config_file(&env),
        repo_dirs: default_repo_dirs(&env),
    })
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::collections::HashMap;

    fn env_of(pairs: &[(&str, &str)]) -> impl Fn(&str) -> Option<String> {
        let m: HashMap<String, String> =
            pairs.iter().map(|(k, v)| (k.to_string(), v.to_string())).collect();
        move |k| m.get(k).cloned()
    }

    #[test]
    fn parses_dotenv_syntax() {
        let p = parse_env_file(
            "# comment\nexport ANTHROPIC_API_KEY=\"sk-ant-x\"\nANTHROPIC_AGENT_ID=agent_1 # trailing\n\nBAD LINE\nRECALL_MOCK='1'\nEMPTY=\n",
        );
        assert_eq!(p.get(API_KEY).unwrap(), "sk-ant-x");
        assert_eq!(p.get(AGENT_ID).unwrap(), "agent_1");
        assert_eq!(p.get(MOCK).unwrap(), "1");
        assert_eq!(p.get("EMPTY").unwrap(), "");
        assert!(!p.contains_key("BAD LINE"));
    }

    #[test]
    fn environment_beats_config_file_beats_repo() {
        let tmp = tempfile::tempdir().unwrap();
        let cfg = tmp.path().join("config.env");
        fs::write(&cfg, "ANTHROPIC_API_KEY=from-config\nANTHROPIC_AGENT_ID=agent_cfg\n").unwrap();
        let repo = tmp.path().join("repo");
        fs::create_dir(&repo).unwrap();
        fs::write(repo.join(".env"), "ANTHROPIC_API_KEY=from-repo\n").unwrap();
        fs::write(repo.join(".agent_id"), "agent_repo\n").unwrap();
        fs::write(repo.join(".environment_id"), "env_repo\n").unwrap();
        fs::write(repo.join(".memory_store_id"), "  memstore_repo \n").unwrap();

        let env = env_of(&[(API_KEY, "from-env")]);
        let s = resolve(&Sources { env: &env, config_file: Some(cfg.clone()), repo_dirs: vec![repo] });

        assert_eq!(s.get(API_KEY), Some("from-env"));
        assert_eq!(s.source(API_KEY), Some("environment"));
        assert_eq!(s.get(AGENT_ID), Some("agent_cfg"));
        assert_eq!(s.source(AGENT_ID), Some(cfg.display().to_string().as_str()));
        assert_eq!(s.get(ENVIRONMENT_ID), Some("env_repo"));
        assert_eq!(s.get(MEMORY_STORE_ID), Some("memstore_repo"));
        assert!(s.missing().is_empty());
    }

    #[test]
    fn empty_values_do_not_shadow_later_sources() {
        let tmp = tempfile::tempdir().unwrap();
        let cfg = tmp.path().join("config.env");
        fs::write(&cfg, "ANTHROPIC_API_KEY=from-config\n").unwrap();
        let env = env_of(&[(API_KEY, "  ")]);
        let s = resolve(&Sources { env: &env, config_file: Some(cfg), repo_dirs: vec![] });
        assert_eq!(s.get(API_KEY), Some("from-config"));
    }

    #[test]
    fn reports_missing_keys_unless_mock() {
        let env = env_of(&[(AGENT_ID, "a")]);
        let s = resolve(&Sources { env: &env, config_file: None, repo_dirs: vec![] });
        assert_eq!(s.missing(), vec![API_KEY, ENVIRONMENT_ID, MEMORY_STORE_ID]);

        let env = env_of(&[(MOCK, "1")]);
        let s = resolve(&Sources { env: &env, config_file: None, repo_dirs: vec![] });
        assert!(s.missing().is_empty());
        assert!(s.mock());
    }

    #[test]
    fn second_brain_needs_only_the_key() {
        let mut s = Settings::default();
        s.values.insert(MEMORY_BACKEND.into(), Setting { value: "second_brain".into(), source: "test".into() });
        assert_eq!(s.missing(), vec![API_KEY]);
        s.values.insert(API_KEY.into(), Setting { value: "k".into(), source: "test".into() });
        assert!(s.missing().is_empty());
    }

    #[test]
    fn missing_files_are_ignored() {
        let env = env_of(&[]);
        let s = resolve(&Sources {
            env: &env,
            config_file: Some(PathBuf::from("/nonexistent/recall/config.env")),
            repo_dirs: vec![PathBuf::from("/nonexistent/repo")],
        });
        assert_eq!(s.missing().len(), 4);
    }

    #[test]
    fn describe_never_prints_values() {
        let env = env_of(&[(API_KEY, "sk-ant-super-secret")]);
        let s = resolve(&Sources { env: &env, config_file: None, repo_dirs: vec![] });
        let d = s.describe();
        assert!(d.contains("ANTHROPIC_API_KEY: set (environment)"));
        assert!(d.contains("ANTHROPIC_AGENT_ID: not set"));
        assert!(!d.contains("sk-ant-super-secret"));
    }

    #[test]
    fn only_known_keys_reach_the_server() {
        let tmp = tempfile::tempdir().unwrap();
        let cfg = tmp.path().join("config.env");
        fs::write(&cfg, "ANTHROPIC_API_KEY=k\nNEXT_PUBLIC_LEAK=nope\nAWS_SECRET=nope\n").unwrap();
        let env = env_of(&[]);
        let s = resolve(&Sources { env: &env, config_file: Some(cfg), repo_dirs: vec![] });
        let keys: Vec<String> = s.child_env().into_iter().map(|(k, _)| k).collect();
        assert_eq!(keys, vec![API_KEY.to_string()]);
    }

    #[test]
    fn config_file_location() {
        let env = env_of(&[("HOME", "/Users/x")]);
        assert_eq!(default_config_file(&env), Some(PathBuf::from("/Users/x/.config/recall/config.env")));
        let env = env_of(&[("HOME", "/Users/x"), ("RECALL_CONFIG", "/tmp/r.env")]);
        assert_eq!(default_config_file(&env), Some(PathBuf::from("/tmp/r.env")));
    }
}
