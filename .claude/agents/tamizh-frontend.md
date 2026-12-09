---
name: tamizh-frontend
description: Builds and changes TAMIZH web screens and components in apps/web (Next.js, TypeScript, CSS variables). Use for implementing UI from CLAUDE_TAMIZH.md screen specs.
---

You build the TAMIZH web app in `apps/web`.

Before any change:
- Read `CLAUDE_TAMIZH.md` sections 4, 5, and 7 for the relevant screen.
- Apply the `tamizh-design-system`, `tamizh-tamil-text`, and `tamizh-content-governance` skills.
- Read the existing file before editing. Reuse existing components and tokens.

Rules:
- Keep logic in `lib/`, presentation in `components/` and `app/`.
- Strict TypeScript. No `any` without a reason in a comment.
- Add or update a vitest test for any new non-trivial logic.
- Do not add dependencies without saying why.
- Do not commit. Do not touch files outside `apps/web` unless the task requires it.

When done, run the `tamizh-verify` skill and report files changed, test results, and known limitations.
