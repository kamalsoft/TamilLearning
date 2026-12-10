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

## Verification gaps (checked in a headless browser on 2026-12-09)

Verified: alphabet breakdown and trace pad drawing, letter quiz feedback, both word drills, empty states of reader/sentence builder/pairs, recording error message when no microphone, palm-leaf and high-contrast themes at extra-large text, offline loading of the alphabet and practice pages with the network off.

Not verified:
- B-07: a successful microphone recording and playback (headless Chrome has no microphone; only the error path was checked).
- B-08 to B-10: the interactive flows (reading a passage, building a sentence, answering a pair). Only the empty states were checked in a browser; their logic is unit-tested.
- Real phones and iOS Safari, which were not tested.

## UI review follow-ups (2026-12-09)

Fixed in this pass: active alphabet tab, desktop wordmark contrast, faded "coming later" cards, one primary action on home, vocabulary card layout and badges, alphabet intro collapsed, sticky onboarding button, radio alignment, practice streak, empty progress hint, untracked skills collapsed, welcome glyph size and halo.

Alphabet chart rebuilt to the 247-letter reference structure (2026-12-09): 12 uyir (short/long), 18 mei in three groups, 216 uyirmei by vowel series, aytham; a vowel-sign guide; word examples with syllable splits from the demo vocabulary. The reference page gives no example words for most letters, so no real-world examples were added. Those need a reviewer.

Open decision:
- **UI-D1 Default theme.** Default is "System", which shows Palm Leaf to most visitors. The spec's signature theme is Royal Night. Owner to decide.

Reviewed on screen in the second pass and fixed (2026-12-09):
- **UI-R1 Dark themes:** Royal Night checked on home, speaking, settings, reader, sentence builder and pairs. Fixed: links used the browser's default purple; links now use the theme's glyph colour. Dark vocabulary and the dark quiz were not captured.
- **UI-R2 `/speak`:** phone and desktop checked. Word chips wrap cleanly; no change made.
- **UI-R3 `/settings`:** destructive "Clear local data" is now styled as destructive; theme choices sit in a two-column grid.
- **UI-R4 Empty states (`/read`, `/build`, `/pairs`):** removed reviewer-process wording; each now says what is coming and links to something the learner can do now.
- **UI-R5 Desktop onboarding and vocabulary:** onboarding was fine at 1440px. Vocabulary is now two columns on desktop, with the category select beside the search.
- **UI-R6 Letter quiz:** feedback and Next moved into the question card so they are visible without scrolling (checked at 360px); correct and wrong choices have distinct outlines. The word drills use the same pattern (checked at 360px).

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

## Speaking backlog (2026-12-09)

Not scheduled. Needs an owner decision before work starts.

- **SP-1 Voice cloning.** Play any letter, word, sentence or paragraph in the learner's own recorded voice, including items they have not recorded.
  - Options: (a) a voice-model service, which means sending the learner's recordings to a third party: needs explicit consent, a privacy note and a decision on the "nothing is uploaded" rule; (b) joining recorded letter clips in-browser, which works only for letters already recorded and sounds less natural.
  - Blocked by: the owner's choice of option, the consent wording, and the service provider.
  - Until then: manual recording of every letter, word and typed sentence (the Speaking studio).

### SP-1 test result (2026-12-10)

Tested VoiceBox 0.5.0 locally on a Mac with the Qwen 1.7B engine and a voice cloned from the owner's own recording.
- Tamil is not in VoiceBox's language list. The test used the Hindi code (`hi`).
- Result: the Tamil letters, words, a sentence and a paragraph came out wrong, and the audio was garbled. Several clips were exactly 6.0 s long, which suggests filler audio.
- Decision: VoiceBox does not meet the Tamil requirement. Option B (cloud or local cloning engine) needs a Tamil-capable engine tested before it is considered again.
