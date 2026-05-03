# 04 — Project Structure

> **Purpose:** Where every file lives. Use this to decide where new code goes.

## Top-level layout

```
lumen/
├── AGENTS.md                    # Agent entrypoint
├── README.md                    # Human entrypoint
├── LICENSE
├── docs/                        # All documentation (these files)
│   └── session/                 # AI dev session logs — see docs/session/session-master.md
├── src/                         # Frontend (React + TS)
├── src-tauri/                   # Backend (Rust)
├── crates/                      # Shared Rust crates
├── scripts/                     # Build & dev scripts
├── .github/workflows/           # CI
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.ts
```

## Frontend (`src/`)

```
src/
├── main.tsx                     # React entrypoint
├── App.tsx                      # Root component, routing
├── components/
│   ├── editor/
│   │   ├── Editor.tsx           # CodeMirror wrapper
│   │   ├── extensions/          # Custom CM6 extensions
│   │   │   ├── wikilink.ts      # [[...]] syntax + autocomplete
│   │   │   ├── tags.ts          # #tag highlighting
│   │   │   └── livePreview.ts   # WYSIWYG-ish rendering
│   │   └── theme.ts
│   ├── sidebar/
│   │   ├── Sidebar.tsx
│   │   ├── FileTree.tsx
│   │   ├── SearchPanel.tsx
│   │   └── TagList.tsx
│   ├── graph/
│   │   ├── GraphView.tsx
│   │   ├── localGraph.ts        # Compute neighborhood
│   │   └── styles.ts
│   ├── panels/
│   │   ├── BacklinksPanel.tsx
│   │   ├── OutlinePanel.tsx
│   │   └── PropertiesPanel.tsx
│   ├── layout/
│   │   ├── Workspace.tsx        # Tabs, splits
│   │   ├── TabBar.tsx
│   │   └── StatusBar.tsx
│   ├── modals/
│   │   ├── QuickSwitcher.tsx    # Ctrl+P
│   │   ├── CommandPalette.tsx   # Ctrl+Shift+P
│   │   └── Settings.tsx
│   └── ui/                      # Generic primitives (Radix + Tailwind)
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Dialog.tsx
│       └── Toast.tsx
├── lib/
│   ├── tauri.ts                 # Typed wrappers around invoke()
│   ├── events.ts                # Tauri event subscriptions
│   ├── markdown.ts              # Client-side md helpers
│   ├── shortcuts.ts             # Keyboard shortcut registry
│   ├── format.ts                # Date/number formatting
│   └── paths.ts                 # Path helpers (resolve, relative)
├── stores/
│   ├── vault.ts                 # Current vault info, file tree
│   ├── editor.ts                # Open tabs, active note
│   ├── search.ts                # Search query, results
│   ├── settings.ts              # User settings
│   └── ui.ts                    # Sidebar visible, theme, etc.
├── hooks/
│   ├── useShortcut.ts
│   ├── useDebouncedSave.ts
│   └── useTauriEvent.ts
├── types/
│   ├── generated.ts             # Auto-generated from Rust via ts-rs
│   └── ui.ts                    # UI-only types
├── styles/
│   ├── globals.css              # Tailwind directives + CSS vars
│   └── editor.css               # CodeMirror theme overrides
└── assets/
    └── icons/
```

## Backend (`src-tauri/`)

```
src-tauri/
├── Cargo.toml
├── tauri.conf.json
├── build.rs
├── icons/
├── capabilities/
│   └── default.json             # Tauri 2 permissions
├── src/
│   ├── main.rs                  # Entry, registers commands & plugins
│   ├── lib.rs                   # Re-exports
│   ├── state.rs                 # AppState (shared across commands)
│   ├── commands/                # Tauri commands (thin wrappers)
│   │   ├── mod.rs
│   │   ├── vault.rs
│   │   ├── notes.rs
│   │   ├── search.rs
│   │   ├── graph.rs
│   │   ├── tags.rs
│   │   └── settings.rs
│   ├── core/                    # Business logic (no Tauri deps)
│   │   ├── mod.rs
│   │   ├── vault.rs             # VaultManager
│   │   ├── note.rs              # Note model + IO
│   │   ├── parser/
│   │   │   ├── mod.rs
│   │   │   ├── frontmatter.rs   # YAML parsing
│   │   │   ├── wikilink.rs      # [[...]] extraction
│   │   │   ├── tags.rs          # #tag extraction
│   │   │   └── markdown.rs      # pulldown-cmark integration
│   │   ├── indexer.rs           # Tantivy wrapper
│   │   ├── watcher.rs           # notify integration
│   │   └── resolver.rs          # Wikilink target resolution
│   ├── db/
│   │   ├── mod.rs
│   │   ├── pool.rs              # r2d2 + rusqlite
│   │   ├── migrations.rs        # Schema migrations
│   │   ├── notes.rs             # Notes CRUD
│   │   ├── links.rs             # Links queries
│   │   └── tags.rs
│   ├── events.rs                # Event names + payloads
│   ├── error.rs                 # Top-level error type
│   └── util/
│       ├── path.rs              # Vault-relative path helpers
│       └── debounce.rs
└── tests/
    └── integration/
```

## Shared crates (`crates/`)

```
crates/
├── lumen-core/                  # Pure logic; no Tauri, no IO
│   ├── Cargo.toml
│   └── src/
│       ├── lib.rs
│       ├── parser/              # Same parsers as src-tauri uses
│       └── model.rs
└── lumen-cli/                   # Standalone CLI binary (later milestone)
    ├── Cargo.toml
    └── src/main.rs
```

`src-tauri` depends on `lumen-core`. The CLI also depends on `lumen-core`. This keeps parsing logic in one place.

## Where do new files go?

| New file is a... | Goes in... |
|---|---|
| React component | `src/components/{area}/` |
| Generic UI primitive | `src/components/ui/` |
| State store | `src/stores/` |
| Hook | `src/hooks/` |
| Tauri command (Rust) | `src-tauri/src/commands/{area}.rs` |
| Business logic (Rust, reusable) | `crates/lumen-core/src/` or `src-tauri/src/core/` |
| SQLite query | `src-tauri/src/db/` |
| Type shared with frontend | Define in Rust with `#[derive(TS)]`, regenerate `src/types/generated.ts` |
| Utility (frontend) | `src/lib/` |
| Utility (backend) | `src-tauri/src/util/` |
| AI-assisted dev session log (one file per session) | `docs/session/` — naming in `session/session-master.md` |

## Naming conventions

- **Rust files:** `snake_case.rs`
- **TS files:** `camelCase.ts` for utilities, `PascalCase.tsx` for components
- **CSS classes:** Tailwind utilities; custom classes are `kebab-case`
- **Tauri commands:** `snake_case` Rust fn → exposed to JS as `snakeCase` (auto by Tauri) — call via `invoke('snake_case', ...)` from the wrapper
