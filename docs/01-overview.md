# 01 — Overview

> **Purpose:** Define what Lumen is, what it isn't, and why it exists.
> **Read before:** `02-architecture.md`

## Vision

A knowledge base app that respects the user: their data is plain markdown files on their disk, the app is open source, and the sync layer is not a paywall.

## Target users

- Developers and power users who already use Obsidian, Logseq, or Org-mode.
- Linux desktop users underserved by Electron-only PKM apps.
- Privacy-conscious users who want end-to-end encrypted sync without a SaaS lock-in.

## Goals

| Goal | Why |
|---|---|
| Plain `.md` files on disk | No lock-in, works with any other tool |
| Obsidian file-format compatibility | Easy migration in/out |
| Linux-first, native feel | Underserved platform; differentiator |
| Fast on large vaults (10k+ notes) | Rust backend, Tantivy index |
| Open-source sync (E2E encrypted) | Obsidian's sync is paid + proprietary |
| iOS support (post-M5) | Same Rust core via Tauri 2 |
| CLI as first-class | Power-user workflows, scripting |
| Local LLM integration (Ollama) | Privacy-respecting AI features |

## Non-goals

| Non-goal | Reason |
|---|---|
| Windows/macOS parity at launch | Linux-first means Linux gets attention; others come later |
| Real-time multi-user collaboration | Different product category; out of scope |
| Web app version | Local-first by design |
| Custom file format | Lock-in we explicitly avoid |
| Building a plugin marketplace at launch | Plugins arrive in M6+ |
| Replicating every Obsidian feature | We pick depth over breadth |

## Differentiators (vs Obsidian, Logseq, others)

1. **Open-source E2E sync** with pluggable backends (S3, WebDAV, self-hosted).
2. **Native Linux integration**: Wayland, freedesktop notifications, system tray, KDE/GNOME polish.
3. **WASM-sandboxed plugins** instead of arbitrary JS.
4. **First-class CLI** (`lumen new`, `lumen search`, `lumen link`).
5. **Local LLM integration** via Ollama for summarization, link suggestion, vault Q&A.
6. **Git as first-class versioning**, not a plugin.

## Success criteria for v1.0

- Open a 10k-note vault in under 3 seconds.
- Search across 10k notes returns under 100 ms.
- Editor stays responsive on a 100k-word note.
- Memory footprint under 300 MB for typical vaults.
- Binary under 30 MB.
- Builds and runs cleanly on Wayland (GNOME + KDE).
