# 03 — Stack

> **Purpose:** Exact dependencies, versions, and rationale.
> **Read before:** `08-setup.md`

## Toolchain

| Tool | Version | Purpose |
|---|---|---|
| Rust | stable (1.78+) | Backend |
| Node.js | 20 LTS | Frontend tooling |
| pnpm | 9.x | Package manager |
| Tauri CLI | 2.x | Build / dev |

## Rust crates (`src-tauri/Cargo.toml`)

| Crate | Version | Purpose |
|---|---|---|
| `tauri` | `2` | App framework |
| `tauri-plugin-fs` | `2` | Filesystem access (scoped) |
| `tauri-plugin-dialog` | `2` | Native dialogs (open folder) |
| `tauri-plugin-os` | `2` | OS info |
| `tauri-plugin-notification` | `2` | Native notifications |
| `serde` | `1` | Serialization |
| `serde_json` | `1` | JSON |
| `serde_yaml` | `0.9` | YAML front-matter |
| `tokio` | `1` | Async runtime |
| `tantivy` | `0.22` | Full-text search |
| `pulldown-cmark` | `0.12` | Markdown parser |
| `notify` | `6` | Filesystem watcher |
| `notify-debouncer-full` | `0.3` | Debouncing for `notify` |
| `rusqlite` | `0.32` (bundled) | SQLite driver |
| `r2d2` + `r2d2_sqlite` | latest | SQLite connection pool |
| `walkdir` | `2` | Recursive file walk |
| `anyhow` | `1` | Top-level error type |
| `thiserror` | `1` | Module-level error enums |
| `tracing` | `0.1` | Structured logging |
| `tracing-subscriber` | `0.3` | Log formatter |
| `regex` | `1` | Wikilink/tag matching |
| `dashmap` | `6` | Concurrent HashMap |
| `ts-rs` | `9` | Generate TS types from Rust |

## Frontend deps (`package.json`)

### Runtime

| Package | Purpose |
|---|---|
| `react`, `react-dom` | UI |
| `@tauri-apps/api` | Tauri bridge |
| `@tauri-apps/plugin-fs`, `-dialog`, `-os`, `-notification` | Plugin clients |
| `codemirror`, `@codemirror/lang-markdown`, `@codemirror/view`, `@codemirror/state`, `@codemirror/commands`, `@codemirror/search`, `@codemirror/autocomplete` | Editor |
| `@lezer/markdown` | Editor's markdown parser |
| `zustand` | State |
| `cytoscape`, `react-cytoscapejs` | Graph view |
| `@radix-ui/react-dialog`, `-dropdown-menu`, `-tooltip`, `-toast`, `-tabs` | UI primitives |
| `tailwindcss`, `@tailwindcss/vite` | Styling |
| `clsx`, `tailwind-merge` | Class composition |
| `lucide-react` | Icons |
| `date-fns` | Date utilities |

### Dev

| Package | Purpose |
|---|---|
| `typescript` | Type checking |
| `vite` | Bundler |
| `@vitejs/plugin-react` | React plugin |
| `eslint`, `@typescript-eslint/*` | Linting |
| `prettier` | Formatting |
| `vitest` | Tests |
| `@types/cytoscape`, `@types/node` | Types |

## Why these choices

| Decision | Reason |
|---|---|
| Tauri over Electron | 10x smaller binary, native webview, iOS support, Rust backend |
| Tantivy over MeiliSearch/Elastic | Embedded, no daemon, Rust-native |
| CodeMirror 6 over Monaco/Lexical | Lighter, better markdown, mobile-friendly |
| Zustand over Redux/Jotai | Minimal boilerplate, fits Tauri's mostly-server-state model |
| Radix over MUI/Chakra | Unstyled, accessible, pairs well with Tailwind |
| pnpm over npm/yarn | Disk efficient, strict, fast |
| `pulldown-cmark` over `comrak` | Faster, used in `mdBook` |
| `notify-debouncer-full` over manual debounce | Handles editor "save dance" (write+rename) |
| SQLite over LMDB/sled | SQL queries for backlinks/tags are simpler than KV |

## Banned / not used

- Electron (size, no iOS).
- Node.js APIs in the frontend (sandbox).
- jQuery (irrelevant in 2026).
- Webpack (Vite is faster).
- Lerna/Nx (single repo, doesn't need it yet).
- Redux (overkill).
- styled-components (Tailwind covers it).
