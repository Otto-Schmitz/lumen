/** Contratos alinhados ao backend (`src-tauri/src/types.rs`). Substituição futura por ts-rs. */

export interface VaultInfo {
  path: string;
  name: string;
  noteCount: number;
  openedAt: number;
}

export interface FileEntry {
  id: string;
  name: string;
  isDirectory: boolean;
}

export interface Settings {
  lastVaultPath: string | null;
  theme: "system" | "light" | "dark";
}
