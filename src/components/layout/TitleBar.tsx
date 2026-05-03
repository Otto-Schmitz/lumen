import { FolderOpen, Moon, Sun, Monitor } from "lucide-react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { cn } from "../../lib/cn";
import { useSettingsStore } from "../../stores/settingsStore";
import { useVaultStore } from "../../stores/vaultStore";
import type { ThemeMode } from "../../lib/theme";

const themeLabels: Record<ThemeMode, string> = {
  system: "Sistema",
  light: "Claro",
  dark: "Escuro",
};

export function TitleBar() {
  const vault = useVaultStore((s) => s.vault);
  const busy = useVaultStore((s) => s.busy);
  const pickAndOpenVault = useVaultStore((s) => s.pickAndOpenVault);
  const closeVault = useVaultStore((s) => s.closeVault);
  const theme = useSettingsStore((s) => s.theme);
  const setTheme = useSettingsStore((s) => s.setTheme);

  return (
    <header
      className={cn(
        "flex h-11 shrink-0 items-center justify-between gap-3 px-3",
        "border-b border-[var(--color-lumen-border)] bg-[var(--color-lumen-surface)]",
      )}
      data-tauri-drag-region
    >
      <div className="flex min-w-0 items-center gap-2">
        <span className="truncate text-sm font-semibold tracking-tight">
          Lumen
        </span>
        {vault ? (
          <span className="truncate text-xs text-[var(--color-lumen-muted)]">
            {vault.name} · {vault.noteCount} notas
          </span>
        ) : (
          <span className="text-xs text-[var(--color-lumen-muted)]">
            Nenhum vault aberto
          </span>
        )}
      </div>

      <div className="flex items-center gap-1">
        {vault ? (
          <button
            type="button"
            onClick={() => void closeVault()}
            disabled={busy}
            className="rounded-md px-2 py-1 text-xs text-[var(--color-lumen-muted)] hover:bg-zinc-200/80 dark:hover:bg-zinc-700/80 disabled:opacity-50"
          >
            Fechar vault
          </button>
        ) : null}

        <button
          type="button"
          onClick={() => void pickAndOpenVault()}
          disabled={busy}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium",
            "bg-[var(--color-lumen-accent)] text-white hover:opacity-90 disabled:opacity-50",
          )}
        >
          <FolderOpen className="size-4" aria-hidden />
          Abrir vault
        </button>

        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-md p-1.5 text-[var(--color-lumen-muted)] hover:bg-zinc-200/80 dark:hover:bg-zinc-700/80"
              aria-label="Tema"
            >
              {theme === "dark" ? (
                <Moon className="size-4" />
              ) : theme === "light" ? (
                <Sun className="size-4" />
              ) : (
                <Monitor className="size-4" />
              )}
            </button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content
              className="z-50 min-w-[10rem] rounded-md border border-[var(--color-lumen-border)] bg-[var(--color-lumen-surface)] p-1 shadow-lg"
              sideOffset={4}
              align="end"
            >
              {(["system", "light", "dark"] as const).map((mode) => (
                <DropdownMenu.Item
                  key={mode}
                  className="cursor-pointer rounded px-2 py-1.5 text-sm outline-none data-highlighted:bg-zinc-200/80 dark:data-highlighted:bg-zinc-700/80"
                  onSelect={() => void setTheme(mode)}
                >
                  {theme === mode ? "✓ " : ""}
                  {themeLabels[mode]}
                </DropdownMenu.Item>
              ))}
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </div>
    </header>
  );
}
