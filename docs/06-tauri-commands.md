# 06 — Tauri Commands

> **Purpose:** Frontend ↔ backend API contract. Every command lives here.
> **Read with:** `05-data-model.md`

## Calling convention

- Rust function with `#[tauri::command]` attribute.
- Must return `Result<T, String>` where `T: Serialize`.
- Async by default. Use `async fn`.
- Register in `src-tauri/src/main.rs` `invoke_handler!` macro.
- Frontend calls via wrapper in `src/lib/tauri.ts`. **Never call `invoke()` directly from a component.**

## Naming

- Rust: `snake_case` (`open_vault`, `read_note`).
- Wrapper: `camelCase` (`openVault`, `readNote`).
- Group by domain: `vault_*`, `note_*`, `search_*`, `graph_*`, `tag_*`, `settings_*`.

## Command catalog

### Vault

| Command | Args | Returns |
|---|---|---|
| `vault_open` | `path: String` | `VaultInfo` |
| `vault_create` | `path: String` | `VaultInfo` |
| `vault_close` | — | `()` |
| `vault_info` | — | `VaultInfo` |
| `vault_reindex` | — | `()` |
| `vault_list_files` | — | `Vec<FileEntry>` |

### Notes

| Command | Args | Returns |
|---|---|---|
| `note_read` | `id: String` | `Note` |
| `note_write` | `id: String, content: String` | `()` |
| `note_create` | `id: String, content: Option<String>` | `Note` |
| `note_delete` | `id: String` | `()` |
| `note_rename` | `old_id: String, new_id: String` | `()` |
| `note_exists` | `id: String` | `bool` |

### Search

| Command | Args | Returns |
|---|---|---|
| `search_query` | `query: String, limit: usize` | `Vec<SearchHit>` |
| `search_by_title` | `prefix: String, limit: usize` | `Vec<SearchHit>` |

### Graph & links

| Command | Args | Returns |
|---|---|---|
| `graph_backlinks` | `id: String` | `Vec<Backlink>` |
| `graph_outlinks` | `id: String` | `Vec<Link>` |
| `graph_global` | — | `GraphData` |
| `graph_local` | `id: String, depth: u32` | `GraphData` |
| `graph_unresolved_links` | — | `Vec<Link>` |

### Tags

| Command | Args | Returns |
|---|---|---|
| `tag_list_all` | — | `Vec<TagCount>` |
| `tag_notes` | `tag: String` | `Vec<SearchHit>` |

### Settings

| Command | Args | Returns |
|---|---|---|
| `settings_get` | — | `Settings` |
| `settings_set` | `settings: Settings` | `()` |

## Events (Rust → frontend)

Emitted with `app.emit(...)`. Frontend subscribes via `@tauri-apps/api/event`.

| Event | Payload | When |
|---|---|---|
| `note-updated` | `{ id: String }` | Note saved or external change detected |
| `note-deleted` | `{ id: String }` | Note removed |
| `note-renamed` | `{ old_id, new_id }` | Note renamed |
| `vault-reindexed` | `{ count: usize }` | Reindex finished |
| `indexing-progress` | `{ done: usize, total: usize }` | During reindex |
| `error` | `{ message: String, kind: String }` | Background task failed |

## Error handling

- All errors converted to `String` at the command boundary via `.map_err(|e| e.to_string())`.
- Internal Rust errors use `thiserror`.
- Frontend wrapper rethrows as `Error`; UI surfaces via toast.

## Adding a new command — checklist

1. Define args & return types. If types are shared, derive `serde::{Serialize,Deserialize}` and `ts_rs::TS` in `src-tauri/src/core/` or `crates/lumen-core/`.
2. Implement business logic in `src-tauri/src/core/` (or `crates/lumen-core/` if reusable).
3. Add thin wrapper in `src-tauri/src/commands/{area}.rs`:
   ```rust
   #[tauri::command]
   pub async fn note_read(
       state: tauri::State<'_, AppState>,
       id: String,
   ) -> Result<Note, String> {
       state
           .vault()
           .read_note(&id)
           .await
           .map_err(|e| e.to_string())
   }
   ```
4. Register in `main.rs`:
   ```rust
   .invoke_handler(tauri::generate_handler![
       commands::notes::note_read,
       // ...
   ])
   ```
5. Regenerate types: `cargo test --package lumen-core ts_export` (or whatever script produces `src/types/generated.ts`).
6. Add wrapper in `src/lib/tauri.ts`:
   ```typescript
   export const noteApi = {
     read: (id: string) => invoke<Note>('note_read', { id }),
     // ...
   };
   ```
7. Use the wrapper from a store or hook — not directly from a component.
8. Add a test in `src-tauri/tests/integration/`.

## Wrapper template (`src/lib/tauri.ts`)

```typescript
import { invoke } from '@tauri-apps/api/core';
import type {
  VaultInfo, Note, SearchHit, Backlink, Link, GraphData, Settings,
} from '../types/generated';

export const vaultApi = {
  open: (path: string) => invoke<VaultInfo>('vault_open', { path }),
  create: (path: string) => invoke<VaultInfo>('vault_create', { path }),
  close: () => invoke<void>('vault_close'),
  info: () => invoke<VaultInfo>('vault_info'),
  reindex: () => invoke<void>('vault_reindex'),
};

export const noteApi = {
  read: (id: string) => invoke<Note>('note_read', { id }),
  write: (id: string, content: string) =>
    invoke<void>('note_write', { id, content }),
  create: (id: string, content?: string) =>
    invoke<Note>('note_create', { id, content }),
  delete: (id: string) => invoke<void>('note_delete', { id }),
  rename: (oldId: string, newId: string) =>
    invoke<void>('note_rename', { oldId, newId }),
};

export const searchApi = {
  query: (query: string, limit = 50) =>
    invoke<SearchHit[]>('search_query', { query, limit }),
  byTitle: (prefix: string, limit = 20) =>
    invoke<SearchHit[]>('search_by_title', { prefix, limit }),
};

// ... graph, tags, settings
```

## Common pitfalls

- **Forgot to register command** → "command not found". Check `invoke_handler!`.
- **Field name casing mismatch** → Tauri auto-converts `snake_case` arg names to `camelCase` in JS. The wrapper passes `camelCase` keys, Rust receives them as the original `snake_case` parameter names. Don't fight this — just be consistent.
- **Returning a `Result<T, E>` where E is not `String`** → won't compile cleanly. Map to `String`.
- **Holding a `&mut` lock across an `.await`** → causes deadlocks. Use `Mutex` from `tokio`, drop guard before awaiting, or restructure.
