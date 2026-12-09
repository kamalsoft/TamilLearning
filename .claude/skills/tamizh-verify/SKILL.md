---
name: tamizh-verify
description: Use before claiming any TAMIZH app change works. Runs tests, lint, and build in apps/web and checks the result honestly.
---

# Verify TAMIZH changes

Run from `apps/web`:

1. `npm test` (vitest). Report pass/fail counts.
2. `npm run lint`.
3. `npm run build` (Next.js production build; this also checks types).
4. If a UI changed, `npm run dev` and check the affected route in a browser, at a 360px phone width and a desktop width. Check the keyboard path and reduced-motion behavior.

Report the actual output. If a step fails, say so with the error. If a step was not run, say that. Do not say "works" without these results.
