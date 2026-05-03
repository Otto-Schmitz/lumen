# 05 — Data Model

> **Purpose:** Vault layout on disk, note format, SQLite schema, type contracts.
> **Read with:** `02-architecture.md`

## Vault layout

```
my-vault/
├── .lumen/                      # App metadata (rebuildable)
│   ├── index/                   # Tantivy index files
│   ├── cache.db                 # SQLite metadata cache
│   ├── workspace.json           # Open tabs, layout state
│   └── settings.json            # Per-vault settings (theme, etc.)
├── .gitignore                   # Recommended: ignore .lumen/index, .lumen/cache.db
├── daily/
│   └── 2026-04-30.md
├── projects/
│   ├── lumen.md
│   └── ideas.md
└── attachments/
    ├── diagram.png
    └── recording.mp3
```

**Invariant:** Deleting `.lumen/` is always safe. Reopening rebuilds it.

## Note file format

Notes are plain UTF-8 markdown. Optional YAML front-matter on top.

```markdown
---
title: My Note
created: 2026-04-30T10:00:00-03:00
updated: 2026-04-30T11:30:00-03:00
tags: [project, rust]
aliases: [lumen-app, the-app]
---

# My Note

Body with [[Wikilink]] and [[Wikilink|alias text]].

Inline tag: #project/rust

Embed: ![[attachments/diagram.png]]

External link: [Example](https://example.com)
```

### Front-matter rules

- Optional. A note without it is still valid.
- Must be the first thing in the file, between two `---` lines.
- `title`: optional. If absent, derived from filename (without `.md`).
- `created`, `updated`: ISO 8601. Auto-populated on first write if missing.
- `tags`: array of strings. Both inline `#tags` and front-matter tags are merged.
- `aliases`: array of strings. Used for wikilink resolution.

### Wikilink syntax

| Syntax | Meaning |
|---|---|
| `[[Note Name]]` | Link to note resolved by title or filename |
| `[[Note Name\|Display]]` | Same, with custom display text |
| `[[folder/Note]]` | Path-qualified (disambiguates duplicates) |
| `[[Note#Heading]]` | Link to a heading within a note |
| `[[Note#^block-id]]` | Link to a block (Obsidian compatibility, M6+) |
| `![[attachment.png]]` | Embed (image, audio, or note transclusion) |

### Wikilink resolution algorithm

1. Strip `display`, `#heading`, `^block` parts → bare target.
2. If target contains `/`, treat as path-qualified, resolve from vault root.
3. Else search for a note where:
   1. Filename (stem) matches case-insensitively, OR
   2. Front-matter `title` matches case-insensitively, OR
   3. An entry in `aliases` matches case-insensitively.
4. If multiple matches, pick alphabetically first by full path (deterministic).
5. If no match, the link is "unresolved" — still rendered but styled differently.

## SQLite schema (`cache.db`)

```sql
-- Schema version 1

CREATE TABLE schema_version (
  version INTEGER PRIMARY KEY
);
INSERT INTO schema_version VALUES (1);

CREATE TABLE notes (
  id            TEXT PRIMARY KEY,        -- vault-relative path, e.g. "projects/lumen.md"
  title         TEXT NOT NULL,           -- from front-matter or filename
  content_hash  TEXT NOT NULL,           -- BLAKE3 of content
  word_count    INTEGER NOT NULL DEFAULT 0,
  size_bytes    INTEGER NOT NULL DEFAULT 0,
  created_at    INTEGER NOT NULL,        -- unix epoch seconds
  updated_at    INTEGER NOT NULL,
  indexed_at    INTEGER NOT NULL
);

CREATE INDEX idx_notes_updated ON notes(updated_at DESC);

CREATE TABLE links (
  source_id  TEXT NOT NULL,              -- note path
  target_id  TEXT,                       -- resolved note path; NULL if unresolved
  target_raw TEXT NOT NULL,              -- original text inside [[...]]
  link_text  TEXT,                       -- display alias if any
  position   INTEGER NOT NULL,           -- byte offset in source
  link_type  TEXT NOT NULL,              -- 'wiki' | 'embed' | 'markdown'
  FOREIGN KEY (source_id) REFERENCES notes(id) ON DELETE CASCADE
);

CREATE INDEX idx_links_target ON links(target_id);
CREATE INDEX idx_links_source ON links(source_id);

CREATE TABLE tags (
  note_id  TEXT NOT NULL,
  tag      TEXT NOT NULL,                -- normalized: lowercase, no leading #
  source   TEXT NOT NULL,                -- 'inline' | 'frontmatter'
  PRIMARY KEY (note_id, tag, source),
  FOREIGN KEY (note_id) REFERENCES notes(id) ON DELETE CASCADE
);

CREATE INDEX idx_tags_tag ON tags(tag);

CREATE TABLE aliases (
  note_id  TEXT NOT NULL,
  alias    TEXT NOT NULL,                -- normalized: lowercase
  PRIMARY KEY (note_id, alias),
  FOREIGN KEY (note_id) REFERENCES notes(id) ON DELETE CASCADE
);

CREATE INDEX idx_aliases_alias ON aliases(alias);
```

Migrations live in `src-tauri/src/db/migrations.rs`. Bump `schema_version` for breaking changes.

## Tantivy schema

| Field | Type | Stored | Indexed |
|---|---|---|---|
| `id` | string | yes | yes |
| `title` | text | yes | yes |
| `body` | text | no | yes |
| `tags` | facet | yes | yes |
| `updated_at` | i64 | yes | yes (fast field) |

Use the default English tokenizer + lowercase + stop-word filter. Add Portuguese tokenizer support later (configurable per vault).

## Shared types (Rust → TS via `ts-rs`)

These are the canonical type definitions. Frontend imports from `src/types/generated.ts` (auto-generated).

```rust
#[derive(Serialize, Deserialize, TS)]
#[ts(export)]
pub struct VaultInfo {
    pub path: String,
    pub name: String,
    pub note_count: usize,
    pub opened_at: i64,
}

#[derive(Serialize, Deserialize, TS)]
#[ts(export)]
pub struct Note {
    pub id: String,           // vault-relative path
    pub title: String,
    pub content: String,
    pub frontmatter: serde_json::Value,
    pub links: Vec<Link>,
    pub tags: Vec<String>,
    pub created_at: i64,
    pub updated_at: i64,
}

#[derive(Serialize, Deserialize, TS)]
#[ts(export)]
pub struct Link {
    pub target_id: Option<String>,
    pub target_raw: String,
    pub link_text: Option<String>,
    pub link_type: LinkType,
    pub position: usize,
}

#[derive(Serialize, Deserialize, TS)]
#[ts(export)]
pub enum LinkType { Wiki, Embed, Markdown }

#[derive(Serialize, Deserialize, TS)]
#[ts(export)]
pub struct Backlink {
    pub source_id: String,
    pub source_title: String,
    pub context: String,      // surrounding text
    pub position: usize,
}

#[derive(Serialize, Deserialize, TS)]
#[ts(export)]
pub struct SearchHit {
    pub id: String,
    pub title: String,
    pub snippet: String,
    pub score: f32,
}

#[derive(Serialize, Deserialize, TS)]
#[ts(export)]
pub struct GraphData {
    pub nodes: Vec<GraphNode>,
    pub edges: Vec<GraphEdge>,
}
```

## Hashing & change detection

- File content hash: BLAKE3 (fast, modern).
- Used to skip reindexing unchanged files on startup.
- Stored in `notes.content_hash`.

## Path normalization

- All paths stored vault-relative.
- Forward slashes only (even on Windows, Tauri normalizes).
- No leading `./`.
- File extension always present (`projects/lumen.md`, never `projects/lumen`).
