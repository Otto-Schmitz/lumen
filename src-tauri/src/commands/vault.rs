use crate::commands::settings;
use crate::state::AppState;
use crate::types::{FileEntry, Settings, VaultInfo};
use std::path::{Path, PathBuf};
use std::time::{SystemTime, UNIX_EPOCH};
use walkdir::WalkDir;

fn now_unix_secs() -> i64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_secs() as i64)
        .unwrap_or(0)
}

fn is_under_lumen_segment(rel: &str) -> bool {
    rel.split('/').any(|seg| seg == ".lumen")
}

#[tauri::command]
pub fn vault_open(state: tauri::State<'_, AppState>, path: String) -> Result<VaultInfo, String> {
    let root = PathBuf::from(&path);
    if !root.exists() {
        return Err(format!("path does not exist: {}", path));
    }
    if !root.is_dir() {
        return Err("path is not a directory".to_string());
    }

    let files = list_markdown_files(&root)?;
    let note_count = files.len();
    let name = root
        .file_name()
        .and_then(|n| n.to_str())
        .unwrap_or("vault")
        .to_string();

    let info = VaultInfo {
        path: path.clone(),
        name,
        note_count,
        opened_at: now_unix_secs(),
    };

    state.set_vault(root)?;

    let mut s = settings::load_settings().unwrap_or_else(|_| Settings::default());
    s.last_vault_path = Some(path);
    settings::save_settings(&s)?;

    Ok(info)
}

#[tauri::command]
pub fn vault_close(state: tauri::State<'_, AppState>) -> Result<(), String> {
    state.clear_vault()
}

#[tauri::command]
pub fn vault_info(state: tauri::State<'_, AppState>) -> Result<VaultInfo, String> {
    let root = state
        .vault_root()?
        .ok_or_else(|| "no vault is open".to_string())?;
    let path = root.to_string_lossy().to_string();
    let files = list_markdown_files(&root)?;
    let name = root
        .file_name()
        .and_then(|n| n.to_str())
        .unwrap_or("vault")
        .to_string();
    Ok(VaultInfo {
        path,
        name,
        note_count: files.len(),
        opened_at: now_unix_secs(),
    })
}

#[tauri::command]
pub fn vault_list_files(state: tauri::State<'_, AppState>) -> Result<Vec<FileEntry>, String> {
    let root = state
        .vault_root()?
        .ok_or_else(|| "no vault is open".to_string())?;
    list_markdown_files(&root)
}

/// Reabre o último vault guardado em `Settings` (se o caminho ainda existir).
#[tauri::command]
pub fn vault_restore_last(state: tauri::State<'_, AppState>) -> Result<Option<VaultInfo>, String> {
    let settings = settings::load_settings()?;
    let Some(ref p) = settings.last_vault_path else {
        return Ok(None);
    };
    let pb = PathBuf::from(p);
    if !pb.is_dir() {
        return Ok(None);
    }
    vault_open(state, p.clone()).map(Some)
}

fn list_markdown_files(root: &Path) -> Result<Vec<FileEntry>, String> {
    let mut files = Vec::new();
    for entry in WalkDir::new(root).into_iter().filter_map(|e| e.ok()) {
        let path = entry.path();
        if !path.is_file() {
            continue;
        }
        if path.extension().and_then(|s| s.to_str()) != Some("md") {
            continue;
        }
        let rel = path.strip_prefix(root).map_err(|e| e.to_string())?;
        let id = rel.to_string_lossy().replace('\\', "/");
        if is_under_lumen_segment(&id) {
            continue;
        }
        let name = path
            .file_name()
            .and_then(|n| n.to_str())
            .unwrap_or("")
            .to_string();
        files.push(FileEntry {
            id,
            name,
            is_directory: false,
        });
    }
    files.sort_by(|a, b| a.id.cmp(&b.id));
    Ok(files)
}
