# Session history

> **Purpose:** Where AI-assisted development sessions are recorded and how to name them.  
> **Read with:** [`docs/README.md`](../README.md), [`AGENTS.md`](../../AGENTS.md)

This folder holds a durable log of AI interactions tied to the repo (investigations, decisions, bugs, architecture).

## Files

Each session should produce **one new markdown file** in this directory.

**Pattern:** `YYYY-MM-DD-session-N.md`

- Use the session **date** (not necessarily the calendar day the file was committed).
- `N` is a zero-padded sequence for that day (`01`, `02`, …).

**Example:** `2026-03-14-session-01.md`

## What to record

Logs help the next human or agent reconstruct:

- Prior investigations and fixes
- Architectural or API choices
- Open questions and follow-ups
- References to commits, PRs, or commands when useful

## File defaults
- **Always** use english

## Relationship to other docs

- **Product and technical truth** stay in numbered docs (`01`–`10`) and code — session files are **narrative history**, not a second spec.
- The documentation index lists this convention: [`docs/README.md`](../README.md).
