# 11 — Git workflow: commits and branches

> **Purpose:** Commit message format, branch model, and cleanup after merge.  
> **Read with:** [`07-conventions.md`](./07-conventions.md) (code style; PR contents)

## Conventional Commits

Every **contribution** is committed with a message that follows **[Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/)**: a `type`, optional `scope`, required `description` after a colon. Use **English**, **imperative** mood (*add*, *fix*, not *added* / *fixed*).

### Single-line messages only (this project)

Do **not** add a **body** or **footers** (no multi-paragraph body, no `BREAKING CHANGE:` footer, no `Refs:` lines). The **entire** message is one line:

```text
<type>[(scope)][!]: <description>
```

- **Description:** short, no trailing period (optional but preferred for consistency); capitalize like a sentence.
- **Scope:** optional; use when it helps scan history (see [07 — Scopes](07-conventions.md#commits)).
- **Breaking change:** if you must flag one, use the `!` form in the **header** only, e.g. `feat(api)!: drop legacy invoke names` (still no body/footer), as allowed by the spec.

### Types (common)

| Type | When |
|---|---|
| `feat` | New user-visible behavior or API |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `chore` | Maintenance, deps, tooling with no feature/fix |
| `refactor` | Code change that is not a fix and does not add a feature |
| `perf` | Performance improvement |
| `test` | Tests only |
| `build` | Build system or external artifacts |
| `ci` | CI configuration |

Other types from the [spec](https://www.conventionalcommits.org/en/v1.0.0/) are allowed if they fit; `feat` and `fix` are the main ones for product work.

### Examples (valid for this repo)

```text
feat(editor): add wikilink autocomplete on [[ trigger
fix(indexer): handle UTF-8 BOM in markdown files
chore(deps): bump tauri to 2.1.1
docs: add git workflow and commit rules
refactor(parser): extract frontmatter into its own module
```

## Branches

- **`main`** is the integration branch; do not commit directly to it (use PRs).
- **One branch per feature** *or* **per release line** (version work), not both mixed in the same branch.
- **Naming (prefix + short kebab description):**
  - Features / behavior: `feat/short-description` (e.g. `feat/wikilink-autocomplete`).
  - Fixes: `fix/short-description`.
  - Releases / version bumps: `release/x.y.z` (e.g. `release/0.2.0`) or `version/x.y.z` — pick one style per team and stay consistent.
  - Chores/docs/ci as needed: `chore/…`, `docs/…`, `ci/…`.

Keep branches **small** and **one concern** per PR (same spirit as [07 — Branches & PRs](07-conventions.md#branches--prs)).

## After the PR is merged

Delete the **merged** branch so the remote and local lists stay clean:

- **Remote:** delete the branch on the host (e.g. GitHub “Delete branch”, or `git push origin --delete <branch>`).
- **Local:** `git branch -d <branch>` (use `-D` only if you are sure it was merged).

Do this **after** the PR is merged into `main`, not before.

## Pull requests

PR titles may mirror the primary commit message or summarize the branch; description still follows [`07-conventions.md`](./07-conventions.md) (what changed, why, how to test). Prefer **squash merge** when it keeps `main` history one commit per PR with a single conventional subject line.
