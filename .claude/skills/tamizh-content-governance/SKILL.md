---
name: tamizh-content-governance
description: Use when adding or editing any learning content in TAMIZH (words, examples, letter data, lessons, demo seeds) or any screen that displays such content.
---

# Content governance (TAMIZH)

Linguistic correctness is a release blocker (`CLAUDE_TAMIZH.md` section 9).

- Every word or example record carries: `source`, `license`, `reviewStatus` (`unreviewed` | `reviewed`), and `lastVerified` (date, or null).
- Demo or seed data must be labeled as demo in both code (`// DEMO SEED`) and UI (a visible "Demo · unreviewed" badge). Never ship demo content as authoritative.
- Do not write example sentences, etymologies, or grammar claims yourself. Leave them out, or ask the Tamil reviewer agent to check them.
- Show register and dialect labels when known. Never present one dialect as the only correct spoken form.
- Distinguish verified meanings from community suggestions in the UI.
- Show the chart methodology wherever the 247 chart is shown: it is a traditional teaching framework, not a full account of modern orthography.
- Keep a visible correction/report path on content screens (a placeholder link is acceptable until the feature exists; say it is a placeholder).
