# 07 — Conventions

> **Purpose:** Code style, naming, commit format. Apply mechanically.

## Rust

### Style

- Format: `cargo fmt` (default rustfmt).
- Lint: `cargo clippy --all-targets -- -D warnings`. Must pass.
- Edition: 2021.

### Errors

- Module-level error type with `thiserror`:
  ```rust
  #[derive(thiserror::Error, Debug)]
  pub enum VaultError {
      #[error("vault not found: {0}")]
      NotFound(PathBuf),
      #[error("io error: {0}")]
      Io(#[from] std::io::Error),
  }
  ```
- Top-level uses `anyhow::Result` only at command-handler boundary.
- Convert to `String` at the Tauri boundary via `.map_err(|e| e.to_string())`.
- Never `unwrap()` or `expect()` outside tests and `main.rs` startup.
- Never `panic!` in command handlers.

### Logging

- Use `tracing`. Never `println!` or `eprintln!`.
- Levels: `error!`, `warn!`, `info!`, `debug!`, `trace!`.
- Add spans for requests: `#[tracing::instrument]` on commands.

### Async

- Tokio everywhere. `async fn` is the default for IO.
- For CPU-bound work (parsing, indexing), use `tokio::task::spawn_blocking`.
- Never block the runtime.

### Modules

- One concept per file. Split when over ~400 lines.
- `mod.rs` re-exports public items.
- Keep `core/` free of Tauri imports (so `lumen-core` stays portable).

### Testing

- Unit tests in same file under `#[cfg(test)] mod tests { ... }`.
- Integration tests in `src-tauri/tests/`.
- Use `tempfile::TempDir` for filesystem tests.

## TypeScript

### Style

- Format: Prettier (default config + `singleQuote: true`).
- Lint: ESLint with `@typescript-eslint/recommended` + `eslint-plugin-react-hooks`.
- Strict mode in `tsconfig.json`. No `any`. Use `unknown` and narrow.

### React

- Function components only.
- Named exports, not default. (Easier refactoring, better autocomplete.)
- Co-locate component with its types and styles. Split when over ~200 lines.
- Hooks: prefix `use`. One concern per hook.

### State

- Local UI state: `useState`.
- Cross-component state: Zustand store.
- Server state (Rust): cache in Zustand, invalidate on Tauri events.
- No prop drilling beyond 2 levels — use a store.

### Imports

- Order: std/builtin → external → internal absolute → relative.
- Path alias `@/*` → `src/*`.

### Naming

- Components: `PascalCase`. File: same name.
- Hooks: `useCamelCase`.
- Stores: `useThingStore`.
- Types/interfaces: `PascalCase`. Suffix only when needed (`Props`, `State`).
- Boolean variables: `isOpen`, `hasFocus`, `canEdit`.

## Commits

Conventional Commits, English, imperative.

```
<type>(<scope>): <subject>

<body>

<footer>
```

Types: `feat`, `fix`, `chore`, `docs`, `refactor`, `perf`, `test`, `build`, `ci`.

Examples:

```
feat(editor): add wikilink autocomplete on [[ trigger
fix(indexer): handle UTF-8 BOM in markdown files
chore(deps): bump tauri to 2.1.1
docs: clarify wikilink resolution algorithm
refactor(parser): extract frontmatter into its own module
```

Scopes: `editor`, `indexer`, `parser`, `vault`, `ui`, `commands`, `db`, `graph`, `search`, `deps`, `ci`.

## Branches & PRs

- `main` is protected. PRs only.
- Branch naming: `feat/short-description`, `fix/...`, `chore/...`.
- One concern per PR. Smaller is better.
- PR description must include: what changed, why, how to test.
- Squash on merge.

## File headers

No legal headers in source files (license is at repo root). Doc comments only when they help.

## Comments

- Explain **why**, not what. The code says what.
- TODOs: `// TODO(scope): description` — include enough context to act on it without you.
- FIXMEs: only for known broken code about to be fixed.
- Remove commented-out code before committing.

## Dependencies

Adding a new dependency requires:

1. Justification in PR description.
2. Check license (MIT, Apache-2.0, BSD ok; GPL/AGPL needs discussion).
3. Check size: avoid heavy deps for small needs.
4. Check maintenance: last release < 12 months, or strong reason to use anyway.

## What "done" means

A feature is done when:

- [ ] Code compiles with no warnings.
- [ ] `cargo clippy` and `pnpm lint` clean.
- [ ] Tests added (or explicit reason none needed).
- [ ] Manual smoke test on Linux passes.
- [ ] Docs updated if behavior changed (this folder).
- [ ] No `console.log` or `dbg!` left behind.
