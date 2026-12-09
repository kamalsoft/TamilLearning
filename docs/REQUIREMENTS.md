# TAMIZH — Feature Requirements (v1 learning release)

Status key: **Ready** (can build now) · **Blocked: content** (needs reviewed Tamil text) · **Blocked: audio** (needs recorded native audio) · **Decision** (conflicts with an earlier product decision)

Source of truth for product rules: `CLAUDE_TAMIZH.md`. Where this file and that spec disagree, the spec wins until a decision is recorded here.

## Product rules (apply to every requirement)

- **R-P1** Tamil script is the primary display. Romanization is not shown on screen (decision recorded in `CLAUDE_TAMIZH.md` §5.4).
- **R-P2** Reference sound comes from the device text-to-speech voice (`ta-IN`) until reviewed native audio exists. The UI must say so where sound is played.
- **R-P3** No Tamil text, translation, etymology or grammar claim is shipped as authoritative without reviewer sign-off. Demo content is labelled `Demo · unreviewed`.
- **R-P4** Child profiles stay private; no public chat, leaderboards or ads.

## Functional requirements

### FR-1 Script & Stroke Lab
- **FR-1.1** Teach uyir, mei and uyirmei in separate structured groups. *Ready (exists as chart).*
- **FR-1.2** Vowel-sign breakdown: for each uyirmei letter, show the base consonant and the vowel sign separately, with the sign's traditional name (kaal, kombu, vilangu, etc.). *Ready for the breakdown; sign-name mapping Blocked: content (reviewer to confirm names).*
- **FR-1.3** Stroke-order animation. *Blocked: content (no reviewed stroke data).*
- **FR-1.4** Canvas practice pad: learner draws a letter; a reference glyph can be overlaid to compare. Automatic stroke/character recognition is out of scope for v1 (self-check only).

### FR-2 Spaced repetition & drill modes
- **FR-2.1** Review scheduling uses SM-2 (ease factor, interval, repetitions) instead of the current Leitner boxes. *Ready.*
- **FR-2.2** Drill modes: Tamil → meaning; meaning → Tamil; listening → meaning. *Ready for words.*
- **FR-2.3** Transliteration → Tamil drill. *Decision: conflicts with R-P1. Not built unless the product owner changes R-P1.*
- **FR-2.4** Sentence fill-in-the-blank. *Blocked: content (needs reviewed sentences).*
- **FR-2.5** Difficult items resurface sooner (SM-2 lapse handling). *Ready.*

### FR-3 Reading & audio immersion
- **FR-3.1** Graded passages (greetings, routines, travel, food, culture) with tap-to-look-up on each word. *Engine Ready; passage text Blocked: content.*
- **FR-3.2** Toggle Tamil script / English translation per passage. *Ready (transliteration toggle is excluded by R-P1).*
- **FR-3.3** Playback with adjustable speed. *Ready for TTS (rate control); native audio Blocked: audio.*

### FR-4 Speaking, pronunciation & listening
- **FR-4.1** Minimal-pair listening quiz (e.g. ள / ழ / ல, ண / ந / ன). *Engine Ready; pairs Blocked: content (reviewer to supply and confirm minimal pairs).*
- **FR-4.2** Self-recording: learner records (explicit mic permission) and plays back, compared with the reference. *Ready (recording + playback); reference audio is TTS until native audio exists.*

### FR-5 Grammar & sentence building
- **FR-5.1** Word-tile ordering exercise: learner orders tiles into a sentence and gets a check. *Engine Ready; sentence patterns Blocked: content.*
- **FR-5.2** Patterns covered: pronouns, postpositions, tense markers, negation, polite vs casual. *Blocked: content.*

### FR-6 Learner controls & accessibility
- **FR-6.1** Font size: three steps (normal, large, extra large). *Ready (replaces the single "larger text" switch).*
- **FR-6.2** Light/dark theme choice. *Ready (already exists as theme choice; verify it covers light and dark).*
- **FR-6.3** Transliteration on/off. *Decision: see FR-2.3.*

### FR-7 Structured content
- **FR-7.1** Lessons, vocabulary, audio metadata and quiz items stored as versioned JSON with clear IDs and tags (topic, level, part of speech). *Ready.*
- **FR-7.2** Automated validation of all content files (schema, duplicate IDs, required metadata, review status). *Ready.*
- **FR-7.3** Adding a lesson must not break existing exercises: validation runs in CI. *Ready.*

### FR-8 Progress, streaks & backup
- **FR-8.1** Streak: consecutive days with at least one completed practice item. *Ready.*
- **FR-8.2** Mastery and review state persist locally. *Exists (per browser).*
- **FR-8.3** Export and import progress as a JSON file, with validation on import. *Ready.*

### FR-9 Offline
- **FR-9.1** App shell and lesson data work offline after first load. *Ready (service worker, Phase 6).*
- **FR-9.2** Audio for offline use. *Blocked: audio (TTS needs no download; recorded audio later).*

### FR-10 Engineering
- **FR-10.1** Modules separated: `lib/content` (data + validation), `lib/audio` (speech + recording), `lib/srs` (scheduling), `lib/practice` (quiz builders), `components/` (UI). *Ready.*
- **FR-10.2** Unit tests for scheduling and quiz logic. *Exists; extend with SM-2.*
- **FR-10.3** `CONTRIBUTING.md` explains how to add a lesson and what review status is needed. *Ready.*
- **FR-10.4** CI on pull requests: install, lint, type-check, test, content validation, build. *Ready.*

## Non-functional requirements

- **NFR-1** Works at 360px width; no horizontal scroll. Tap targets ≥ 44px (≥ 64px in little-learner mode).
- **NFR-2** WCAG 2.2 AA for web; reduced-motion respected.
- **NFR-3** No personal data leaves the device in v1 (progress is local; export is a user-initiated file).
- **NFR-4** Every new non-trivial logic module has unit tests.

## Explicitly out of scope for v1

- Automatic handwriting or stroke recognition.
- Accounts, sync between devices, public profiles.
- Any content that has not passed reviewer sign-off being labelled authoritative.
