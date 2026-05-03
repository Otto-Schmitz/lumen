# 02 — Architecture

> **Purpose:** High-level system design and data flow.
> **Read before:** `05-data-model.md`, `06-tauri-commands.md`

## Layers

```
┌────────────────────────────────────────────────────────────┐
│  Frontend (React + TS + CodeMirror)                        │
│  - UI state (Zustand)                                      │
│  - Editor                                                  │
│  - Graph view (Cytoscape)                                  │
└────────────────────┬───────────────────────────────────────┘
                     │  invoke() / events
┌────────────────────▼───────────────────────────────────────┐
│  Tauri IPC Bridge                                          │
│  - Commands (request/response)                             │
│  - Events (push from Rust)                                 │
└────────────────────┬───────────────────────────────────────┘
                     │
┌────────────────────▼───────────────────────────────────────┐
│  Rust Backend                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐    │
│  │  Vault   │  │  Parser  │  │ Indexer  │  │ Watcher  │    │
│  │ manager  │  │ (md+wiki)│  │(Tantivy) │  │(notify)  │    │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘    │
│  ┌──────────┐  ┌──────────┐                                │
│  │ Metadata │  │   Sync   │                                │
│  │ (SQLite) │  │ (later)  │                                │
│  └──────────┘  └──────────┘                                │
└────────────────────┬───────────────────────────────────────┘
                     │
┌────────────────────▼───────────────────────────────────────┐
│  Filesystem                                                │
│  - vault/*.md                                              │
│  - vault/.lumen/index/  (Tantivy)                          │
│  - vault/.lumen/cache.db (SQLite)                          │
└────────────────────────────────────────────────────────────┘
```

## Core data flow: opening a vault

1. User picks folder → frontend calls `open_vault(path)`.
2. Rust validates path, creates `.lumen/` if missing.
3. Walk vault, parse each `.md` (front-matter, links, tags).
4. Populate SQLite cache.
5. Build/refresh Tantivy index.
6. Start filesystem watcher.
7. Return `VaultInfo` to frontend.
8. Frontend renders file tree, ready for edit.

## Core data flow: editing a note

1. User edits in CodeMirror → debounced (500 ms) save.
2. Frontend calls `write_note(path, content)`.
3. Rust writes file, parses, updates SQLite (links, tags), updates Tantivy index.
4. Rust emits `note-updated` event → frontend invalidates caches (backlinks panel, etc.).
5. Watcher sees the write but skips (own-write deduplication).

## Core data flow: external file change (sync, git pull, manual edit)

1. Watcher detects change.
2. Rust re-parses file, updates SQLite + Tantivy.
3. Emit `note-updated` event.
4. Frontend reconciles: if note is open in editor, prompt user (or auto-merge if no local changes).

## Threading model

- Tauri commands run on a Tokio runtime (async).
- File watcher runs on its own thread, sends events via channel to async tasks.
- Tantivy indexing runs in a thread pool to avoid blocking commands.
- SQLite access serialized via a connection pool (`rusqlite` + `r2d2`).

## Error model

- Internal Rust errors: `thiserror`-based enums per module (`VaultError`, `ParseError`, `IndexError`).
- Top-level command errors converted to `String` via `anyhow::Error` → `.to_string()`.
- Frontend treats every command as fallible, shows toast on error.
- Never panic across the FFI boundary. Use `Result` everywhere.

## State ownership

| State | Owner | Notes |
|---|---|---|
| Note content (on disk) | Filesystem | Source of truth |
| Note metadata (links, tags) | SQLite cache | Rebuildable from disk |
| Search index | Tantivy | Rebuildable from disk |
| Open editor buffer | Frontend (Zustand) | Synced to disk on save |
| UI layout (tabs, sidebar) | Frontend + `.lumen/workspace.json` | Persisted on close |
| User settings | `.lumen/settings.json` | Read by both Rust and TS |

## Extensibility hooks (future, not M0–M5)

- Plugin runtime: WASM modules with a defined ABI for hooks (`on_note_save`, `on_search`, `transform_render`).
- LLM provider trait: `Ollama`, `OpenAI-compatible`, `Anthropic` implementations.
- Sync provider trait: `Git`, `Automerge+S3`, `Automerge+WebDAV`.

## Key invariants

- The `.lumen/` directory must be safe to delete; reopening the vault rebuilds it.
- A note's path on disk is its canonical ID (relative to vault root, with `.md` extension).
- Wikilinks resolve case-insensitively but with a deterministic tiebreaker (alphabetical by full path).
- Watcher events for the app's own writes are deduplicated within a 200 ms window.
