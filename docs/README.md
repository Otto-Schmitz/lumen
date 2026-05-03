# Documentation Index

| # | File | Topic |
|---|---|---|
| — | [`../AGENTS.md`](../AGENTS.md) | Agent entrypoint (read first) |
| — | [`../.cursorrules`](../.cursorrules) | Auto-loaded rules for Cursor |
| 01 | [`01-overview.md`](./01-overview.md) | Vision, goals, non-goals |
| 02 | [`02-architecture.md`](./02-architecture.md) | System design, data flow |
| 03 | [`03-stack.md`](./03-stack.md) | Dependencies & versions |
| 04 | [`04-project-structure.md`](./04-project-structure.md) | Folder layout |
| 05 | [`05-data-model.md`](./05-data-model.md) | Vault, notes, schemas |
| 06 | [`06-tauri-commands.md`](./06-tauri-commands.md) | Frontend ↔ backend API |
| 07 | [`07-conventions.md`](./07-conventions.md) | Code style, commits |
| 08 | [`08-setup.md`](./08-setup.md) | Dev environment |
| 09 | [`09-roadmap.md`](./09-roadmap.md) | Milestones |
| 10 | [`10-glossary.md`](./10-glossary.md) | Terms |
| 11 | [`11-git-workflow.md`](./11-git-workflow.md) | Commits (Conventional), branches, post-merge cleanup |
| — | [`session/session-master.md`](./session/session-master.md) | AI development session logs (naming, purpose) |

## AI session logs (`docs/session/`)

Per-session write-ups from AI-assisted development live under **`docs/session/`**. They preserve decisions, investigations, and handoff context across chats.

- **Index / rules:** [`session/session-master.md`](./session/session-master.md) — file naming (`YYYY-MM-DD-session-N.md`), what to record.
- **Individual sessions:** one markdown file per session, same folder.

Agents should **read recent session files** when continuing work that depends on prior investigation; **append or create** a session file when the user asks for a durable log or at milestone-sized changes (team convention).

## Conventions used in these docs

- **Headings** are the navigation surface — keep them short and skimmable.
- **Tables** for structured info that's referenced by lookup, not read linearly.
- **Code blocks** for any literal command, identifier, or schema — agents copy from them.
- **Cross-references** at the top of each file (`Read with: ...`).
- **No prose for prose's sake.** Every paragraph earns its place.
- **One source of truth per fact.** If schema changes, update `05-data-model.md` and nothing else.
- **Git:** commit and branch rules live in `11-git-workflow.md`; `07-conventions.md` points there.
