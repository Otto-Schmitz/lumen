import { open } from "@tauri-apps/plugin-dialog";
import { create } from "zustand";
import { vaultApi } from "../lib/tauri";
import type { FileEntry, VaultInfo } from "../types/generated";

type VaultState = {
  vault: VaultInfo | null;
  files: FileEntry[];
  busy: boolean;
  error: string | null;
  bootstrap: () => Promise<void>;
  pickAndOpenVault: () => Promise<void>;
  closeVault: () => Promise<void>;
  refreshFiles: () => Promise<void>;
};

export const useVaultStore = create<VaultState>((set, get) => ({
  vault: null,
  files: [],
  busy: false,
  error: null,

  bootstrap: async () => {
    set({ busy: true, error: null });
    try {
      const restored = await vaultApi.restoreLast();
      if (restored) {
        const files = await vaultApi.listFiles();
        set({ vault: restored, files });
      }
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      set({ error: message });
    } finally {
      set({ busy: false });
    }
  },

  pickAndOpenVault: async () => {
    set({ busy: true, error: null });
    try {
      const selected = await open({
        directory: true,
        multiple: false,
        title: "Abrir vault (pasta com notas Markdown)",
      });
      const path =
        typeof selected === "string"
          ? selected
          : Array.isArray(selected)
            ? selected[0]
            : null;
      if (!path) {
        set({ busy: false });
        return;
      }
      const info = await vaultApi.open(path);
      const files = await vaultApi.listFiles();
      set({ vault: info, files });
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      set({ error: message });
    } finally {
      set({ busy: false });
    }
  },

  closeVault: async () => {
    set({ busy: true, error: null });
    try {
      await vaultApi.close();
      set({ vault: null, files: [] });
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      set({ error: message });
    } finally {
      set({ busy: false });
    }
  },

  refreshFiles: async () => {
    const { vault } = get();
    if (!vault) return;
    set({ busy: true, error: null });
    try {
      const files = await vaultApi.listFiles();
      set({ files });
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      set({ error: message });
    } finally {
      set({ busy: false });
    }
  },
}));
