---
name: memory-manager
description: Audit and tidy the persistent memory folder (MEMORY.md index plus one file per memory) so recall stays small and accurate. Use when the user asks to clean, check, prune or organise memory, or when MEMORY.md has grown long or has broken links.
---

# Memory manager

Goal: keep memory small, accurate and cheap to load. Read the index first; open a memory file only when its line is relevant or when you are checking it.

## Steps

1. **Read the index only.** Open `MEMORY.md` in the project memory folder. Each line should be one short pointer: `- [Title](file.md) — hook`. No memory content lives there.
2. **Check every pointer.** For each `file.md` in the index, confirm the file exists. Remove index lines whose file is missing; list the orphan files that have no index line and ask before deleting them.
3. **Check frontmatter on each file you open.** Required: `name`, `description`, `metadata.type` (user | feedback | project | reference). Fix or flag files without it.
4. **Find duplicates.** Two files on the same fact: keep the newer, merge useful lines into it, delete the other only after the user agrees.
5. **Check for stale facts.**
   - `project` memories with relative dates ("next week", "yesterday"): convert to absolute dates.
   - Facts that name a file, function or flag: verify it still exists before keeping it.
   - Anything the repo or git history already records: delete it from memory.
6. **Keep the index short.** One line per memory, under about 150 characters. Shorten long hooks.
7. **Report.** Give the counts: files kept, updated, removed (or proposed for removal), and index lines changed. Ask before any deletion.

## Rules

- Never store secrets, credentials, personal contact details or IP addresses.
- Feedback and project memories keep their **Why:** and **How to apply:** lines.
- Do not delete a memory without showing the user what it contained.
