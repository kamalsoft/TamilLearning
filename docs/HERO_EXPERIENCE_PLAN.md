# Landing hero: curved edges, filters, highlights and soft motion

Status: **plan for review. Nothing is built yet.** Builds on `docs/HERO_ANIMATION_PLAN.md` (zoom, drifting light and text entrance, already live).

## 1. What the request asks for

1. **Curved edges**: round the hero's corners.
2. **Filter animation**: colour and light move slowly across the picture.
3. **Random highlights**: items in the picture (the book, a child, a lotus, a tree) light up or shade in turn, in a random order.
4. **More soft animation**: gentle entrances and small motions that never distract.

## 2. The main constraint

The hero is one flat image. The browser cannot see the book or a child, so any highlight needs one of these:

| Option | How | Accuracy | Effort |
|---|---|---|---|
| A. Measured hotspots (recommended to start) | Place a soft glow or shadow at fixed percentages of the picture, measured once from the image | Good for large items (book, lotus, tree); approximate for small figures | Low |
| B. Separate layers from the generator | Ask for the same scene with one item per layer (transparent PNG), or a mask per item | High; each item can be lit exactly | Medium: needs new generation |
| C. Image segmentation tool | Cut out items automatically | High, but needs a tool and review | Medium to high |

Recommendation: **A now, B later** if the highlights need to follow the shapes exactly.

## 3. Design

### 3.1 Curved edges
- Desktop band: 28 px radius on all corners, inside the full-width band (the band still spans the screen; only the picture's corners are rounded). Option to make it a card-like panel inside the page margin. **Decision needed (see §6).**
- Phone banner: 20 px radius.
- Overflow hidden, so the animated picture follows the curve.

### 3.2 Filter animation (the whole picture)
- A slow hue shift of ±4°, saturation 100% ↔ 108%, brightness 100% ↔ 104%, over 16 s, alternating.
- Applied to a layer above the picture with `mix-blend-mode`, not to the picture itself, so the browser does not re-filter a large image every frame.
- Kept subtle: the scene should look the same, only slightly warmer and cooler over time.

### 3.3 Random highlights (items)

Each item is a hotspot: a position, a size, and an effect.

| Item (example) | Position (of picture, %) | Effect | Notes |
|---|---|---|---|
| Open book on stand | to measure | Warm glow, then a gentle emboss (inner light) | Strongest; the reading theme |
| A child reading | to measure | Soft highlight (lighter overlay) | Small; keep the glow tight |
| Lotus flowers | to measure | Shimmer (a slow light pass) | Three or four lotuses as one item |
| The tree | to measure | Shadow breathing (darker, then back) | Gives depth |
| Hut or school | to measure | Light sweep across the roof | Once per cycle |

Behaviour:
- **One or two items at a time**, chosen at random from the list each cycle, so it never looks busy.
- **Random order** is picked on page load (so each visit differs) and each cycle lasts 6 to 10 s, with a 2 s pause between items.
- **Glow and emboss** use `box-shadow` or a radial gradient on a small absolutely placed element. Shadow uses a darker radial gradient.
- Hotspots are `aria-hidden`; they add no meaning and do not change the text.

### 3.4 More soft animations
- **Picture entrance**: fade in from a slight blur (8 px → 0) over 1.2 s when the page loads.
- **Hero text**: the existing staggered rise, kept.
- **Buttons**: a soft lift on hover (2 px) and a gentle press; no bounce.
- **Header**: the active link fades its background in over 200 ms.
- **Nothing** loops faster than once every 2 s, and nothing flashes (no effect exceeds 3 flashes per second).

## 4. Performance and accessibility

- Animate only `transform`, `opacity`, and the blend or filter layer above the picture. No layout changes during motion.
- Limit the number of animated layers on screen at once (the hotspots plus the filter layer: at most four).
- **Reduced motion**: all of §3.2 to §3.4 stop; the picture stays still and the highlight shows as a fixed, soft glow on the book only.
- Contrast: the text stays on the dark panel side; no hotspot is placed under the headline or buttons.
- Mobile: hotspots scale with the picture (percent positions); on phones, only the book and one child are used.

## 5. Verification (when built)

- Computed style: radius on the hero; animation names on the filter layer and hotspots.
- Position check: each hotspot sits on its item at 1440 px and at 360 px (screenshot overlay).
- Randomness: two page loads show different highlight orders.
- Reduced motion emulated: no animation names active; the book glow is still visible.
- Frame check: no more than four animated layers in a frame; no flashing.

## 6. Decisions for you

1. **Curved edges:** full-width band with rounded corners, or a rounded panel inside the page margin?
2. **Hotspots or new layers:** start with measured hotspots (option A), or ask the generator for separate item layers (option B)?
3. **Which items highlight:** the book, one child, the lotus pond, the tree? Tell me the list, or I'll use the five in §3.3.
4. **Intensity:** subtle (default), or more visible?
5. **Filter animation:** keep the warm and cool drift, or drop it?

## 7. Next steps after review

1. Measure item positions from the current hero at 1440 px and 360 px.
2. Build the curved edges, the filter layer and the entrance (small, low-risk first).
3. Add the hotspots one at a time, checking each position in the browser.
4. Run the checks in §5 and record the results.
