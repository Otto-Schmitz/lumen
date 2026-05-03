import { Brain } from "lucide-react";

export function AgentBrainPanel() {
  return (
    <section
      className="flex w-72 shrink-0 flex-col border-l border-[var(--color-lumen-border)] bg-[var(--color-lumen-surface)]"
      aria-label="Contexto para agentes"
    >
      <div className="flex items-center gap-2 border-b border-[var(--color-lumen-border)] px-3 py-2 text-xs font-medium text-[var(--color-lumen-muted)]">
        <Brain className="size-3.5" aria-hidden />
        Cérebro local
      </div>
      <div className="space-y-3 p-3 text-sm leading-relaxed text-[var(--color-lumen-muted)]">
        <p>
          O Lumen guarda o teu conhecimento em{" "}
          <strong className="font-medium text-zinc-700 dark:text-zinc-300">
            Markdown no disco
          </strong>
          , com estrutura compatível com Obsidian.
        </p>
        <p>
          Para agentes de IA, isto funciona como{" "}
          <strong className="font-medium text-zinc-700 dark:text-zinc-300">
            memória de longo prazo verificável
          </strong>
          : o mesmo conteúdo que vês na árvore é o que ferramentas e modelos
          podem indexar ou ler (com o teu controlo).
        </p>
        <p className="text-xs">
          Próximos passos no roadmap: pesquisa Tantivy, wikilinks, integração
          Ollama (M6).
        </p>
      </div>
    </section>
  );
}
