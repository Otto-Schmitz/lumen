# AGENTS.md

> **READ THIS FIRST.** This file is the entrypoint for any AI agent (Cursor, Claude Code, Copilot) working on this project.

## What is this project?

**Lumen** — open-source, local-first knowledge base app. Obsidian-like, but FOSS, Linux-first, with iOS as a follow-up target via Tauri 2.

## Tech stack (one-liner)

Tauri 2 + Rust (backend) + React + TypeScript (frontend) + Tantivy (search) + SQLite (metadata cache) + CodeMirror 6 (editor).

## How to navigate these docs

Read in this order on first contact:

| # | File | When to read |
|---|---|---|
| 1 | `AGENTS.md` (this file) | Always first |
| 2 | `docs/01-overview.md` | Vision, goals, non-goals |
| 3 | `docs/02-architecture.md` | High-level system design |
| 4 | `docs/03-stack.md` | Exact versions, why each lib |
| 5 | `docs/04-project-structure.md` | Where files live |
| 6 | `docs/05-data-model.md` | Vault layout, SQLite schema, note format |
| 7 | `docs/06-tauri-commands.md` | Frontend ↔ backend API contract |
| 8 | `docs/07-conventions.md` | Code style, commit format, naming |
| 9 | `docs/08-setup.md` | First-time setup & dev loop |
| 10 | `docs/09-roadmap.md` | Milestones, current focus |
| 11 | `docs/10-glossary.md` | Project-specific terms |
| 12 | `docs/11-git-workflow.md` | Conventional Commits, branches, delete after merge |
| — | `docs/session/session-master.md` | AI session log convention; optional read on handoff |

After the first read, **load only files relevant to the current task** (see "Task routing" below).

## Task routing

| If the task is about... | Load these files |
|---|---|
| Adding a Tauri command | `06-tauri-commands.md`, `07-conventions.md` |
| Editor features (CodeMirror) | `04-project-structure.md`, `07-conventions.md` |
| Search / indexing | `02-architecture.md`, `05-data-model.md` |
| File parsing (markdown, wikilinks) | `05-data-model.md`, `02-architecture.md` |
| UI components | `04-project-structure.md`, `07-conventions.md` |
| Build / packaging | `08-setup.md` |
| Anything mentioning a milestone | `09-roadmap.md` |
| Continuing an AI thread / investigating prior agent decisions | Latest files in `docs/session/` (see `session/session-master.md`) |
| Commits, branches, PR merge cleanup | `11-git-workflow.md` |

## Hard rules (never violate)

1. **No `localStorage` for vault data.** All persistence goes through Rust. Use `localStorage` only for ephemeral UI state (last opened tab, theme).
2. **All Tauri commands return `Result<T, String>`.** Never panic across the FFI boundary.
3. **No direct `invoke()` calls in React components.** Always go through the typed wrapper in `src/lib/tauri.ts`.
4. **Markdown files on disk are the source of truth.** SQLite is a derived cache — must be rebuildable from the `.md` files alone.
5. **Compatibility with Obsidian's file format is a goal.** Do not invent custom syntax that breaks `[[wikilinks]]`, `#tags`, or YAML front-matter.
6. **No `any` in TypeScript.** Use `unknown` and narrow.
7. **Run `cargo fmt` and `cargo clippy -- -D warnings` before committing Rust.**
8. **Run `pnpm lint` before committing TS.**
9. **Tauri commands must be registered** in `src-tauri/src/main.rs` `invoke_handler!` macro. Forgetting this is the #1 cause of "command not found" errors.
10. **Mobile (iOS) targets come AFTER M5.** Do not add iOS-specific code until then.

## Soft rules (default, override only if asked)

- Prefer Rust for any CPU-heavy work (parsing, indexing, file walking).
- Prefer streaming/async over loading whole vault into memory.
- Keep components under 200 lines; split when they grow.
- Write a test when fixing a bug.
- New dependency? Justify in PR description.

## When in doubt

- Check `docs/10-glossary.md` for ambiguous terms.
- Check `docs/09-roadmap.md` to see if the feature is in scope for the current milestone.
- If the task builds on earlier AI work, skim **`docs/session/`** (newest files first) per `docs/session/session-master.md`.
- If still unclear, ask the user before guessing.

## What NOT to do

- Do not refactor unrelated code while implementing a feature.
- Do not add UI libraries (we use Tailwind + Radix).
- Do not add state management libraries (we use Zustand).
- Do not "improve" file formats — keep Obsidian compatibility.
- Do not write Electron-style code (no Node APIs in frontend; backend is Rust).
