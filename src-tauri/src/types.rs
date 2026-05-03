//! Tipos partilhados com o frontend. Alinhados a `docs/05-data-model.md` / `docs/06-tauri-commands.md`.

use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct VaultInfo {
    pub path: String,
    pub name: String,
    pub note_count: usize,
    pub opened_at: i64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct FileEntry {
    /// Caminho relativo ao vault, barras `/`.
    pub id: String,
    pub name: String,
    pub is_directory: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Settings {
    pub last_vault_path: Option<String>,
    /// `"system"` | `"light"` | `"dark"`
    pub theme: String,
}

impl Default for Settings {
    fn default() -> Self {
        Self {
            last_vault_path: None,
            theme: "system".to_string(),
        }
    }
}
