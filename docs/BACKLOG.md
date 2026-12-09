# TAMIZH — Backlog

Ordered by dependency and value. Each item is built and tested before the next starts. Browser checks are listed under "Verification gaps" below. Requirement IDs refer to `docs/REQUIREMENTS.md`.

## Ready — in order

| ID | Item | Requirements | Status |
|----|------|--------------|--------|
| B-01 | Versioned content in JSON + validator + `npm run validate:content` | FR-7.1, FR-7.2, FR-7.3 | Done |
| B-02 | Module layout, `CONTRIBUTING.md`, CI workflow | FR-10.1, FR-10.3, FR-10.4 | Done |
| B-03 | Streak + progress export/import with validation | FR-8.1, FR-8.3 | Done |
| B-04 | SM-2 scheduler + drill modes (Tamil→meaning, meaning→Tamil, listening→meaning) | FR-2.1, FR-2.2, FR-2.5 | Done |
| B-05 | Three font-size steps; verify light/dark themes | FR-6.1, FR-6.2 | Done |
| B-06 | Script Lab: structured groups, vowel-sign breakdown, practice canvas | FR-1.1, FR-1.2, FR-1.4 | Done |
| B-07 | Self-recording pad with playback beside reference (TTS) | FR-4.2 | Done |
| B-08 | Reader engine: tap-to-look-up, script/translation toggle, speed control | FR-3.2, FR-3.3, FR-3.1 engine | Done (passages not added) |
| B-09 | Word-tile sentence builder engine | FR-5.1 | Done (no patterns) |
| B-10 | Minimal-pair listening engine | FR-4.1 | Done (no pairs) |
| B-11 | Offline app shell (service worker) | FR-9.1 | Done |

## Verification gaps (not yet checked in a browser)

- B-05: light and high-contrast themes at extra-large text (screenshot did not render).
- B-06: trace pad drawing and breakdown on a selected uyirmei letter.
- B-07: microphone recording and playback.
- B-08 to B-10: reader, sentence builder and pairs screens (empty states only; their logic is unit-tested).
- B-11: offline behaviour (service worker serves cached pages with the network off).

## Blocked — not scheduled until the owner unblocks them

| Requirement | Blocker |
|-------------|---------|
| FR-1.3 Stroke-order animation | Needs reviewed stroke data |
| FR-1.2 sign-name mapping (kaal/kombu/vilangu) | Reviewer must confirm names and which sign each one is |
| FR-2.3 Transliteration → Tamil drill | Conflicts with R-P1 (romanization not shown). Owner decision |
| FR-2.4 Fill-in-the-blank | Needs reviewed sentences |
| FR-3.1 Passage text | Needs reviewed passages (greetings, routines, travel, food, culture) |
| FR-4.1 Minimal-pair word lists | Reviewer must supply and confirm pairs |
| FR-5.2 Sentence patterns | Reviewer must supply and confirm patterns |
| FR-9.2 Offline recorded audio | Needs native audio recordings |
