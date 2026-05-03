import { BookOpen } from "lucide-react";
import { useVaultStore } from "../../stores/vaultStore";

export function EditorPane() {
  const vault = useVaultStore((s) => s.vault);

  return (
    <main
      className="flex min-w-0 flex-1 flex-col bg-[var(--color-lumen-bg)]"
      aria-label="Editor"
    >
      <div className="flex items-center gap-2 border-b border-[var(--color-lumen-border)] px-3 py-2 text-xs text-[var(--color-lumen-muted)]">
        <BookOpen className="size-3.5" aria-hidden />
        <span>Editor</span>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-2 p-6 text-center">
        {vault ? (
          <>
            <p className="max-w-sm text-sm text-[var(--color-lumen-muted)]">
              O editor Markdown (CodeMirror 6) chega no milestone{" "}
              <strong className="text-zinc-700 dark:text-zinc-300">M1</strong>.
              Por agora, use este vault como fonte de verdade em disco para o seu
              fluxo com agentes.
            </p>
          </>
        ) : (
          <p className="max-w-sm text-sm text-[var(--color-lumen-muted)]">
            Abra um vault para preparar o espaço de edição.
          </p>
        )}
      </div>
    </main>
  );
}
