use std::path::PathBuf;
use std::sync::Mutex;

pub struct VaultSession {
    pub root: PathBuf,
}

pub struct AppState {
    vault: Mutex<Option<VaultSession>>,
}

impl AppState {
    pub fn new() -> Self {
        Self {
            vault: Mutex::new(None),
        }
    }

    pub fn set_vault(&self, root: PathBuf) -> Result<(), String> {
        let mut g = self
            .vault
            .lock()
            .map_err(|_| "vault state unavailable".to_string())?;
        *g = Some(VaultSession { root });
        Ok(())
    }

    pub fn clear_vault(&self) -> Result<(), String> {
        let mut g = self
            .vault
            .lock()
            .map_err(|_| "vault state unavailable".to_string())?;
        *g = None;
        Ok(())
    }

    pub fn vault_root(&self) -> Result<Option<PathBuf>, String> {
        let g = self
            .vault
            .lock()
            .map_err(|_| "vault state unavailable".to_string())?;
        Ok(g.as_ref().map(|v| v.root.clone()))
    }
}
