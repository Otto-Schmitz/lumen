import { invoke } from "@tauri-apps/api/core";
import type { FileEntry, Settings, VaultInfo } from "../types/generated";

export const vaultApi = {
  open: (path: string) => invoke<VaultInfo>("vault_open", { path }),
  close: () => invoke<void>("vault_close"),
  info: () => invoke<VaultInfo>("vault_info"),
  listFiles: () => invoke<FileEntry[]>("vault_list_files"),
  restoreLast: () => invoke<VaultInfo | null>("vault_restore_last"),
};

export const settingsApi = {
  get: () => invoke<Settings>("settings_get"),
  set: (settings: Settings) => invoke<void>("settings_set", { settings }),
};
