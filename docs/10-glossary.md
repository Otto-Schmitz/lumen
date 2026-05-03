# 10 — Glossary

> **Purpose:** Disambiguate terms that mean specific things in this codebase.

| Term | Meaning here |
|---|---|
| **Vault** | A folder on disk containing the user's notes. Has a `.lumen/` subdirectory with metadata. |
| **Note** | A single `.md` file inside a vault. |
| **Note ID** | The note's path relative to the vault root, with `.md` extension. Example: `projects/lumen.md`. Canonical identifier. |
| **Wikilink** | An internal link using `[[...]]` syntax. |
| **Backlink** | The reverse of a wikilink: notes that link **to** the current note. |
| **Outlink** | Links going **out from** the current note. |
| **Unresolved link** | A wikilink whose target doesn't exist as a note yet. |
| **Embed** | A `![[...]]` reference that inlines the target's content (image, audio, or note transclusion). |
| **Front-matter** | The optional YAML block at the top of a note, between two `---` lines. |
| **Alias** | An alternative name for a note, declared in front-matter `aliases:`. Used for wikilink resolution. |
| **Tag** | A label, either inline (`#name`) or in front-matter (`tags: [name]`). Hierarchical with `/` (e.g. `#project/rust`). |
| **Index** | The Tantivy full-text search index, stored in `.lumen/index/`. |
| **Cache** | The SQLite database at `.lumen/cache.db` storing derived metadata (links, tags, aliases). |
| **Watcher** | The `notify`-based filesystem watcher that detects external changes. |
| **Resolver** | The component that turns a wikilink target string into a concrete note ID. |
| **Workspace** | The user's UI state (open tabs, layout) — persisted in `.lumen/workspace.json`. |
| **Settings** | Per-vault user preferences in `.lumen/settings.json`. |
| **Command** | A `#[tauri::command]`-annotated Rust function exposed to the frontend. |
| **Event** | A message pushed from Rust to the frontend via `app.emit(...)`. |
| **Plugin** | A WASM module that extends Lumen via defined hooks (M8+). |
| **Sync provider** | An implementation of the sync trait — Git, S3, WebDAV, etc. (M7+). |
| **PKM** | Personal Knowledge Management — the product category. |
| **CRDT** | Conflict-free Replicated Data Type. Used by Automerge for sync. |
| **AppState** | The Tauri-managed shared state struct holding vault, index, db pool. |

## Spelling & casing

- **Lumen** — proper noun, always capitalized.
- **markdown** — lowercase unless at sentence start.
- **wikilink** — one word, lowercase.
- **front-matter** — hyphenated.
- **Tauri** — proper noun, capitalized.
- **filesystem** — one word.

## Avoid these terms

- "Document" — use **note** instead. Documents implies Word-like; we have markdown.
- "Database" — be specific: **SQLite cache** or **Tantivy index**.
- "Project" — ambiguous. Use **vault** for the user's data, **codebase** or **repo** for our source.
- "Page" — we don't have pages. Use **note**.
