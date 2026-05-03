import { FileText } from "lucide-react";
import { cn } from "../../lib/cn";
import { useVaultStore } from "../../stores/vaultStore";

export function FileTree() {
  const files = useVaultStore((s) => s.files);

  if (files.length === 0) {
    return (
      <p className="text-xs text-[var(--color-lumen-muted)]">
        Nenhum ficheiro <code>.md</code> encontrado (pastas <code>.lumen</code>{" "}
        são ignoradas).
      </p>
    );
  }

  return (
    <ul className="space-y-0.5 text-sm" role="tree">
      {files.map((f) => {
        const depth = f.id.split("/").length - 1;
        return (
          <li
            key={f.id}
            role="treeitem"
            className={cn(
              "flex items-center gap-1.5 rounded px-1 py-0.5 text-zinc-800 dark:text-zinc-200",
            )}
            style={{ paddingLeft: `${8 + depth * 12}px` }}
          >
            <FileText className="size-3.5 shrink-0 opacity-60" aria-hidden />
            <span className="min-w-0 truncate" title={f.id}>
              {f.name}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
