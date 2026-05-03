import { create } from "zustand";
import { applyThemeToDocument, parseTheme, type ThemeMode } from "../lib/theme";
import { settingsApi } from "../lib/tauri";

type SettingsState = {
  theme: ThemeMode;
  loaded: boolean;
  load: () => Promise<void>;
  setTheme: (theme: ThemeMode) => Promise<void>;
};

export const useSettingsStore = create<SettingsState>((set) => ({
  theme: "system",
  loaded: false,

  load: async () => {
    const s = await settingsApi.get();
    const theme = parseTheme(s.theme);
    applyThemeToDocument(theme);
    set({ theme, loaded: true });
  },

  setTheme: async (theme) => {
    applyThemeToDocument(theme);
    const prev = await settingsApi.get().catch(() => ({
      lastVaultPath: null,
      theme: "system",
    }));
    await settingsApi.set({
      lastVaultPath: prev.lastVaultPath,
      theme,
    });
    set({ theme });
  },
}));

/** Mantém o modo sistema sincronizado quando `theme === 'system'`. */
export function subscribeSystemTheme() {
  const mq = globalThis.matchMedia?.("(prefers-color-scheme: dark)");
  if (!mq) return () => {};

  const handler = () => {
    const { theme } = useSettingsStore.getState();
    if (theme === "system") {
      applyThemeToDocument("system");
    }
  };

  mq.addEventListener("change", handler);
  return () => mq.removeEventListener("change", handler);
}
