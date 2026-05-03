mod commands;
mod state;
mod types;

use state::AppState;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .manage(AppState::new())
        .invoke_handler(tauri::generate_handler![
            commands::settings::settings_get,
            commands::settings::settings_set,
            commands::vault::vault_open,
            commands::vault::vault_close,
            commands::vault::vault_info,
            commands::vault::vault_list_files,
            commands::vault::vault_restore_last,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
