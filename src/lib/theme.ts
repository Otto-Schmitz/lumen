export type ThemeMode = "system" | "light" | "dark";

function systemPrefersDark(): boolean {
  return globalThis.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
}

export function resolveEffectiveTheme(mode: ThemeMode): "light" | "dark" {
  if (mode === "system") {
    return systemPrefersDark() ? "dark" : "light";
  }
  return mode;
}

export function applyThemeToDocument(mode: ThemeMode) {
  const effective = resolveEffectiveTheme(mode);
  document.documentElement.classList.toggle("dark", effective === "dark");
}

export function parseTheme(s: string): ThemeMode {
  if (s === "light" || s === "dark" || s === "system") {
    return s;
  }
  return "system";
}
