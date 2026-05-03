# 09 — Roadmap

> **Purpose:** Milestones, current focus, what's in/out of scope.
> **Update:** When a milestone closes or scope changes.

## Current milestone

**M0 — Skeleton**

## Status legend

- `[ ]` not started
- `[~]` in progress
- `[x]` done
- `[-]` deferred / out of scope for now

---

## M0 — Skeleton

Goal: app launches, can open a folder, lists `.md` files. No editing yet.

- [ ] Tauri 2 project scaffolded
- [ ] Tailwind + Radix configured
- [ ] Three-pane layout: sidebar / editor / right panel
- [ ] Dark/light theme toggle (system default)
- [ ] "Open vault" via native folder picker
- [ ] File tree of the vault
- [ ] Persist last-opened vault path

**Exit criteria:** open a folder of markdown files and see them in a tree.

---

## M1 — Editor

Goal: read and write `.md` files with a real editor.

- [ ] CodeMirror 6 integrated with markdown lang support
- [ ] Click file → open in editor
- [ ] Debounced auto-save (500 ms)
- [ ] Keyboard shortcuts: Ctrl+S, Ctrl+N (new note), Ctrl+W (close tab)
- [ ] Multi-tab support
- [ ] YAML front-matter parsing in Rust
- [ ] Split-view preview (basic, render markdown to HTML)
- [ ] Syntax highlighting for code blocks (a sane subset of langs)

**Exit criteria:** edit a note, save it, close, reopen, content persists.

---

## M2 — Wikilinks & backlinks

Goal: notes link to each other and we know about it.

- [ ] Wikilink parser in Rust (handles `[[name]]`, `[[name|alias]]`, `[[folder/name]]`)
- [ ] SQLite cache populated with links on save
- [ ] Backlinks panel (right sidebar)
- [ ] Resolution algorithm implemented (per `05-data-model.md`)
- [ ] Autocomplete on `[[` trigger in editor
- [ ] Click wikilink → opens target (or creates if missing)
- [ ] Unresolved links styled differently
- [ ] Tag extraction (inline `#tags` + front-matter)

**Exit criteria:** in note A, write `[[B]]`. Open B, see A in backlinks.

---

## M3 — Search

Goal: find anything fast.

- [ ] Tantivy index built on vault open
- [ ] Watcher reindexes on file changes
- [ ] Quick switcher (Ctrl+P): fuzzy search by title
- [ ] Full-text search (Ctrl+Shift+F): query + snippets
- [ ] Tag list panel (sidebar)
- [ ] Click tag → list notes with that tag

**Exit criteria:** in a 1k-note vault, search returns under 100 ms.

---

## M4 — Graph view

Goal: visualize the link structure.

- [ ] Cytoscape integration
- [ ] Global graph: all notes + links
- [ ] Local graph: current note + neighbors at depth N
- [ ] Filters: tag, date range
- [ ] Click node → open note
- [ ] Zoom, pan, layout options

**Exit criteria:** opening graph view on 1k notes is interactive (60 fps pan/zoom).

---

## M5 — Linux polish & v0.1.0 release

Goal: a real Linux app, not a prototype.

- [ ] AppImage build in CI
- [ ] `.deb` build in CI
- [ ] Flatpak manifest + Flathub submission prep
- [ ] System tray icon (optional, opt-in)
- [ ] Native notifications (libnotify via Tauri plugin)
- [ ] Wayland tested on GNOME 45+ and KDE Plasma 6
- [ ] HiDPI scaling correct
- [ ] xdg-open integration (open links in default browser)
- [ ] First public release: v0.1.0

**Exit criteria:** a stranger can install via AppImage and use it without reading the README.

---

## M6 — Differentiation

Goal: do what Obsidian doesn't.

- [ ] Git integration (status, commit, push, pull, diff in-app)
- [ ] Ollama integration (model picker, "summarize note", "suggest links", "ask vault")
- [ ] CLI binary (`lumen new`, `lumen search`, `lumen open`)
- [ ] Workspace export (ZIP of vault + manifest)

**Exit criteria:** these features feel native, not bolted on.

---

## M7 — Sync

Goal: end-to-end encrypted sync, open source.

- [ ] Automerge integration for note CRDTs
- [ ] Sync provider trait (`Git`, `S3`, `WebDAV`)
- [ ] Conflict resolution UI
- [ ] Key management (passphrase → key derivation)
- [ ] Sync status in status bar

**Exit criteria:** two devices stay in sync without a hosted service.

---

## M8 — Plugins

Goal: third-party extensibility, sandboxed.

- [ ] WASM plugin runtime (`wasmtime` or `wasmer`)
- [ ] Plugin ABI: hooks for `on_note_save`, `on_render`, `on_command`
- [ ] Plugin manager UI
- [ ] Capability-based permissions (read fs, network, etc.)
- [ ] Example plugin (Pomodoro timer or word counter)

---

## M9 — iOS

Goal: Lumen on iPhone.

- [ ] Tauri 2 iOS build configured
- [ ] Touch-first UI adaptations
- [ ] iCloud sync option
- [ ] TestFlight beta

---

## Out of scope (current)

These have been considered and rejected for now. Revisit if priorities change.

- Windows / macOS first-class support (best-effort works, not the focus)
- Real-time collaboration
- Hosted SaaS version
- WYSIWYG-only editor (we keep markdown source visible)
- Custom rich-media editor (canvas/whiteboard) — Excalidraw integration via plugin instead
- Built-in publishing platform

## How to update this file

When closing a milestone:

1. Mark items `[x]`.
2. Update "Current milestone" at the top.
3. Add a "Closed: YYYY-MM-DD" line under the milestone heading.
4. Move any unfinished items to the next milestone or the "Out of scope" list with a reason.
