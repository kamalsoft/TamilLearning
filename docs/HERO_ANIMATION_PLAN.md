# Landing hero: animation plan

Scope: the landing page hero (`apps/web/app/page.tsx`, `.home-hero`). The hero is a flat picture, so animation works on the picture as a whole, with a light layer and the text.

## Goals
- Calm and premium, not busy: the page should feel alive without drawing attention from the headline or the button.
- Fast: only `transform` and `opacity` are animated, so nothing reflows and the frame rate holds.
- Accessible: everything stops for users who ask for reduced motion, and nothing flashes.

## Animations

| # | Element | Motion | Timing | Why |
|---|---------|--------|--------|-----|
| 1 | Picture | Slow zoom from 100% to 106%, alternating | 18 s, ease in and out, infinite | Gives depth without moving the scene's subject away |
| 2 | Light layer | A soft warm glow drifts left to right over the picture | 12 s, alternating | Suggests morning light on the scene |
| 3 | Headline, line, button | Fade up 12 px, staggered | 0.7 s each, 0.12 s apart, once on load | Draws the eye to the message in order |

## Rules
- Only `transform` and `opacity`. No animation of `background-position`, `width` or `height`.
- The light layer is above the picture, below the text, and does not take clicks (`pointer-events: none`).
- Reduced motion: the global rule that stops animations for `prefers-reduced-motion` already covers these; the test checks it.
- No scroll-linked motion and no JavaScript: the animations are CSS only, so they cost nothing on load.

## Verification
- Computed style: the animation names and durations are set on the picture, the light layer and the three text elements.
- Reduced motion emulated: the animation names are `none`.
- Frame check: two captures a few seconds apart show the picture and the light layer in different places.
- Layout is unchanged: the hero's size and the text positions match the previous build.

## Out of scope (later, if wanted)
- Mouse-follow or scroll parallax.
- Animated scene elements (the book glow, the rabbits). These need separate artwork layers from the generator.
