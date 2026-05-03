import { FileTree } from "./FileTree";
import { useVaultStore } from "../../stores/vaultStore";

export function Sidebar() {
  const vault = useVaultStore((s) => s.vault);
  const error = useVaultStore((s) => s.error);

  return (
    <aside
      className="flex w-60 shrink-0 flex-col border-r border-[var(--color-lumen-border)] bg-[var(--color-lumen-surface)]"
      aria-label="Explorador do vault"
    >
      <div className="border-b border-[var(--color-lumen-border)] px-2 py-2 text-xs font-medium uppercase tracking-wide text-[var(--color-lumen-muted)]">
        Notas
      </div>
      <div className="min-h-0 flex-1 overflow-auto p-2">
        {error ? (
          <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
        ) : null}
        {vault ? (
          <FileTree />
        ) : (
          <p className="text-sm text-[var(--color-lumen-muted)]">
            Abra uma pasta com ficheiros <code className="text-xs">.md</code>{" "}
            para listar o vault.
          </p>
        )}
      </div>
    </aside>
  );
}
