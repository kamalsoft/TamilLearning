---
name: tamizh-design-system
description: Use when building or styling any TAMIZH UI component, screen, theme, layout, navigation, or motion effect in apps/web.
---

# TAMIZH design system

Source of truth: `CLAUDE_TAMIZH.md` section 4 and 5. Visual reference only: `TAMIZH_Visual_Asset_Pack/`.

- Colors are CSS custom properties on `:root` in `apps/web/app/globals.css`. Components use `var(--token)`, never hard-coded hex values.
- Themes are set with `data-theme` on `<html>`: `royal-night` (default), `palm-leaf`, `temple-sunrise`, `high-contrast`. `system` resolves via `prefers-color-scheme`.
- Brand tokens come from the spec: midnight #080F2E, indigo #14265B, blue #254A8A, gold #F5B82E, gold-light #FFE08A, ivory #FFF8E8, cream #F4E8CF, terracotta #B85C38, teal #1C9A91, coral #E97868.
- Never use color alone for correctness, progress, or status. Pair color with an icon or text label.
- Tap targets: at least 44×44 CSS px. Use larger targets when `data-mode="little"`.
- Mobile-first: bottom navigation below 900px, left sidebar at 900px and above. No horizontal page scroll at 360px width.
- Glow and 3D effects are decorative only. Keep glyphs crisp, and never block interaction on an animation.
- Respect `prefers-reduced-motion` (disable float/sweep) and offer a static fallback.
- Focus must be visible on every interactive element (`:focus-visible`).
- Use semantic HTML: `button`, `label`, `fieldset`/`legend` for radio groups, `aria-current` for active nav, and `aria-label` for glyph buttons.
- Keep business logic in `lib/`. Components only render and call handlers.
