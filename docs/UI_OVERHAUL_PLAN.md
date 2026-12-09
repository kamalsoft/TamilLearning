# UI/UX overhaul: audit and plan

Source: `docs/ui_overhaul_spec.md`. This plan turns that spec into ordered steps. Each step ends with tests, a browser check at 360px and 1440px, and a local commit.

## 1. Audit (2026-12-09)

| Area | Current state | Gap against the spec |
|---|---|---|
| Framework | Next.js 16.5.1, React 19.3.1, TypeScript | None. Keep. |
| Styling | Plain CSS variables in `apps/web/app/globals.css`, no Tailwind | Spec allows CSS variables. Keep; no Tailwind. |
| Themes | Four palettes via `data-theme`: royal-night (default), palm-leaf, temple-sunrise, high-contrast | Spec wants `explorer`, `scholar`, `architect`. Add them; keep the existing four as "classic" palettes. |
| Theme switcher | Only in Settings | Spec wants it in the top bar and profile. There is no top bar yet; add one to Home and keep Settings. |
| Fonts | Noto Sans Tamil only; the rest is system UI | Need Fredoka, Nunito, Plus Jakarta Sans, Inter, JetBrains Mono. |
| Radius, borders, shadows | Fixed in `.card` and `.btn` | Need per-theme tokens (radius, border width, hard shadow, glow). |
| Layout | Home is a vertical stack of cards | Needs a Bento grid "Command Center". |
| Motion | CSS keyframe float only | Framer Motion not installed. Install in step 5. |
| Confetti | Not installed | canvas-confetti in step 6, only if it stays light. |
| Persistence | Profile in localStorage | Theme choice already persists. Add XP to the profile. |
| Tests | 64 unit tests; no contrast check | Add contrast checks for all themes (step 2). |

## 2. Decisions taken for this pass

- **Personas map to `data-theme`.** Explorer, Scholar and Architect are new values of `data-theme`. Persona and age mode stay separate: age mode sets content and density, the theme sets the look.
- **Classic palettes stay.** Royal Night, Palm Leaf, Temple Sunrise and High Contrast remain as "classic" choices. Remove them later only if you ask.
- **CSS variables, not Tailwind.** The codebase already uses them, and the spec allows them.
- **Motion waits.** Framer Motion is step 5, after the layout is stable.

## 3. Steps

1. **Audit and plan.** Done (this file).
2. **Theme engine.** Three persona tokens (`explorer`, `scholar`, `architect`) plus shared radius, border, shadow and font tokens. A `ThemeSwitcher`, shown on Home and in Settings. Contrast tests for every theme. Fonts loaded.
3. **Bento Grid dashboard.** Home becomes the Command Center: hero "Continue learning" with a progress ring and session estimate; momentum tile with streak, a 12-week activity heatmap and XP/rank; quick-launch tiles; today's word; learning path. Responsive: one column on phones, four on desktop.
4. **Journey map.** Node-based path with locked, active (pulsing) and completed nodes, drawn as a winding path (Explorer) or a node graph (Architect).
5. **Motion.** Install Framer Motion. Staggered entrances, spring button states, animated counters and progress bars, skeleton loaders. Respect reduced motion.
6. **Celebrations.** Confetti on lesson completion and streak milestones, badge modal with 3D tilt. Only if the bundle stays light.
7. **Focus studio.** Lesson view with a collapsible sidebar, sticky progress bar and a distraction-free toggle.
8. **Motivation copy.** Dynamic greeting by time of day and status; trophy case with silhouetted badges; hover previews on curriculum cards.
9. **Verify.** Mobile, tablet and desktop at 360, 768 and 1440 px in all three themes; contrast checks; keyboard path; reduced motion.

## 4. Open questions for you

- **Default persona.** Should the persona follow the age mode automatically (kids → Explorer, adults → Scholar, experts → Architect), or stay a manual choice? Step 2 uses a manual choice.
- **Mascot and artwork.** Step 6 can reuse the generated mascots. The Explorer mode suggests more playful art than the set has.
- **XP rules.** Step 3 awards XP per answer (10 for a correct answer, 2 for a wrong one). Tell me if you want different values.
