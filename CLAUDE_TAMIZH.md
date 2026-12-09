# CLAUDE.md --- தமிழ் (Tamizh): Tamil Learning & Vocabulary Universe

> **Project purpose:** Build a beautiful, accessible, AI-assisted Tamil
> learning platform for children, teens, adults, heritage learners, and
> advanced Tamil scholars. This file is the product and implementation
> source of truth for Claude Code.
>
> **Important project separation:** This is a new Tamil-learning
> product. Keep it separate from the existing JobPilot project and its
> `CLAUDE.md`.

------------------------------------------------------------------------

## 1. Product vision

Create **தமிழ் \| TAMIZH**, a cross-platform Tamil learning app that
helps anyone move from first contact with the Tamil script to confident
reading, writing, speaking, vocabulary, grammar, literature, and
linguistic exploration.

The experience should feel: - Welcoming and playful for children. -
Clear, structured, and confidence-building for new learners. - Efficient
and practical for everyday learners. - Deep, reference-rich, and
intellectually satisfying for advanced learners and experts. - Proudly
rooted in Tamil language and culture, while meeting modern international
product-design and accessibility standards.

**Core promise:** Learn Tamil at your own pace, from your first letter
to expert-level mastery.

### Important scope clarification

"Every Tamil word" is an open-ended and evolving linguistic corpus, not
a finite list that can be guaranteed complete. Build an extensible
**Tamil Vocabulary Atlas** with a strong verified core dictionary, clear
source/provenance, dialect and register labels, and a data-import
pipeline. Never claim that the initial release contains every Tamil
word. Make it possible to grow the lexicon over time through reviewed
contributions and licensed/open datasets.

------------------------------------------------------------------------

## 2. Audience, age groups, and proficiency

Do not use age as the only signal for difficulty. Onboarding should
capture both age band and self-reported proficiency; adapt content,
visual density, language, pacing, and recommendations using both. Let
users change these settings at any time.

### Age-based experience modes

  ----------------------------------------------------------------------------
  Mode                                   Typical age Experience
  --------------------- ---------------------------- -------------------------
  Little Learners                               3--6 Large tap targets,
                                                     audio-first, short
                                                     sessions, tracing,
                                                     playful rewards,
                                                     parent/guardian support

  Kids                                         7--12 Guided lessons,
                                                     illustrated words,
                                                     mini-games, reading and
                                                     spelling challenges

  Teens                                       13--17 Streaks, goals, practical
                                                     vocabulary, stories,
                                                     social-safe challenges,
                                                     exam-friendly practice

  Adults                                         18+ Goal-led learning,
                                                     travel/conversation
                                                     tracks, flexible
                                                     practice, progress
                                                     insights

  Family                                       Mixed Parent/guardian-managed
                                                     profiles and shared
                                                     learning activities
  ----------------------------------------------------------------------------

Age bands are defaults, not restrictions. Provide age-appropriate
privacy, parental controls, and child-safe experiences. Do not expose
children to public chat, public leaderboards, targeted advertising, or
unmoderated user content.

### Proficiency levels

1.  **New to Tamil** --- script unfamiliar; start with sounds and visual
    recognition.
2.  **Beginner** --- knows some letters or words; build core script,
    pronunciation, and everyday vocabulary.
3.  **Intermediate** --- read simple sentences; develop grammar,
    listening, speaking, and comprehension.
4.  **Advanced** --- nuanced grammar, longer texts, idioms, registers,
    and composition.
5.  **Expert / Scholar** --- morphology, etymology, prosody, literary
    Tamil, historical forms, dialectology, corpus search, and linguistic
    references.

Provide a placement check that can be skipped. Do not force experienced
readers through alphabet lessons.

------------------------------------------------------------------------

## 3. Learning content and curriculum

### Tamil script foundation

Teach the standard modern Tamil script carefully and accurately: - 12
உயிரெழுத்துகள் (uyir / vowels). - 18 மெய்யெழுத்துகள் (mei / consonants). - 1
ஆய்த எழுத்து (āytham). - 216 உயிர்மெய்யெழுத்துகள் (uyirmei combinations). -
The conventional 247-letter teaching chart (12 + 18 + 1 + 216).

Explain that the 247 chart is a traditional learning framework; do not
imply that it represents every possible modern spelling, loanword,
Grantha-derived character, or orthographic convention. Add an optional
advanced section for Grantha letters and loanword spelling conventions,
with scholarly review.

### Curriculum pathways

**Path A --- Discover Tamil** - Script orientation and letter
families. - Vowel sounds and consonant sounds. - Uyir, mei, uyirmei, and
aytham. - Letter recognition and matching. - Stroke order and guided
tracing. - Listen, repeat, record, and compare.

**Path B --- Build Words** - Syllables and word formation. - Everyday
nouns, verbs, adjectives, pronouns, numbers, colors, family, food,
nature, school, travel, body, time, and common expressions. - Word-image
matching, spelling, pronunciation, and recall. - Singular/plural and
basic inflections.

**Path C --- Speak & Understand** - Greetings and introductions. -
Everyday conversations and situational dialogues. - Listening
comprehension. - Pronunciation and speech practice. - Formal, informal,
and respectful forms of address.

**Path D --- Read & Write** - From letters to words, phrases, and
sentences. - Reading fluency. - Dictation and spelling. - Sentence
construction. - Short passages, stories, and comprehension.

**Path E --- Grammar & Mastery** - Parts of speech and sentence
structure. - Case markers, tense, agreement, suffixes, and
sandhi/punarchi. - Word roots, morphology, derivation, compounds, and
idioms. - Literary vs spoken Tamil. - Dialects and regional usage. -
Etymology with confidence/provenance labels. - Classical texts, prosody,
and historical language.

### Vocabulary Atlas / word chart

Every word record should support: - Tamil headword and
Unicode-normalized form. - Transliteration (consistent scheme; show/hide
setting). - Pronunciation audio and optional phonetic/IPA representation
where reviewed. - Meaning in the selected interface language. - Part of
speech. - Example sentence in Tamil and translation. - Audio for word
and example sentence. - Category, topic, difficulty, and age
suitability. - Register: spoken, formal, literary, colloquial, archaic,
technical, etc. - Region/dialect labels when known. - Synonyms,
antonyms, related words, root/derivation links. - Alternate spellings
and variant forms. - Source, license, reviewer, review status, and
last-verified date.

Search must support Tamil script, transliteration, meaning, categories,
and partial matches. Include filters and alphabet/letter-family
browsing. Clearly distinguish verified meanings from community
suggestions.

### Learning mechanics

-   Spaced repetition and adaptive review.
-   Daily learning goal and optional streaks.
-   Practice modes: listen, identify, trace, write, speak, spell, match,
    translate, and use in a sentence.
-   Gentle corrections with an explanation, not just right/wrong.
-   Offline lesson packs and saved vocabulary.
-   Bookmarks, personal word lists, revision reminders.
-   Optional AI tutor that answers within the learner's level and cites
    the app's reviewed content where possible.
-   Explain uncertainty; do not invent Tamil etymologies, grammar rules,
    or translations.

------------------------------------------------------------------------

## 4. Visual identity and design system

### Brand direction

Brand name: **தமிழ் \| TAMIZH**\
Suggested tagline: **Learn • Explore • Master**\
Personality: luminous, scholarly, warm, contemporary, culturally
grounded.

Use glowing, dimensional Tamil letters as a signature visual element.
The 3D treatment should make the script feel precious and inviting, not
turn every screen into a noisy game. Use real, correctly shaped Tamil
glyphs rendered with a Tamil-capable font; never approximate letterforms
with decorative Latin fonts.

### Primary color theme --- Royal Indigo & Gold

  Token                 Hex         Use
  --------------------- ----------- ----------------------------
  `brand.midnight`      `#080F2E`   Deep background
  `brand.indigo`        `#14265B`   Primary surfaces
  `brand.blue`          `#254A8A`   Secondary surfaces
  `brand.gold`          `#F5B82E`   Primary action, highlights
  `brand.goldLight`     `#FFE08A`   Glow, selected states
  `brand.ivory`         `#FFF8E8`   Light surface
  `brand.cream`         `#F4E8CF`   Warm background
  `brand.terracotta`    `#B85C38`   Cultural accent
  `brand.teal`          `#1C9A91`   Success/learning
  `brand.coral`         `#E97868`   Gentle warning
  `text.primaryDark`    `#17213B`   Text on light surfaces
  `text.primaryLight`   `#FFF9EC`   Text on dark surfaces
  `text.muted`          `#AEB9D2`   Secondary text on dark
  `surface.cardDark`    `#17244A`   Dark cards
  `surface.cardLight`   `#FFFFFF`   Light cards

### Theme modes

1.  **Royal Night** --- indigo, navy, gold glow; default signature
    theme.
2.  **Palm Leaf** --- warm ivory, leaf green, muted gold; calm reading
    and study theme.
3.  **Temple Sunrise** --- cream, terracotta, saffron, rose-gold;
    cultural discovery and welcome screens.
4.  **High Contrast** --- accessible contrast and reduced decorative
    effects.
5.  **System / Light / Dark** --- follow device preference.

Keep semantic colors consistent across themes. Never rely on color alone
to communicate correctness, progress, or status.

### Typography

-   Tamil script: Noto Sans Tamil or another verified, high-quality
    Tamil Unicode font with complete required glyph coverage.
-   Latin UI: Inter or system sans-serif.
-   Literary/reading mode: a readable Tamil text face with adjustable
    size and line height.
-   Use font fallback testing on iOS, Android, Windows, macOS, and major
    browsers.
-   Test pulli, vowel signs, ligatures/combining marks, line breaks,
    search, and copy/paste.
-   Do not manually split Tamil grapheme clusters or reverse Unicode
    text.

### 3D letter treatment and motion

-   Hero letters: carefully extruded gold material, soft bevel, warm rim
    light, subtle shadow, and controlled bloom.
-   Idle motion: slow float or gentle light sweep, never constant
    aggressive spinning.
-   On selection: soft glow pulse and a short, optional sound cue.
-   Tracing: show stroke order and progress without obscuring the actual
    glyph.
-   Use lightweight CSS/SVG/canvas techniques or optimized 3D only where
    it adds value.
-   Provide static fallback, reduced-motion mode, and low-power mode.
-   Keep text crisp and legible; avoid excessive glow around small
    glyphs.
-   Animation must not delay interaction or block lesson progression.

### Layout rules

-   Responsive web and mobile layouts.
-   Mobile-first learning experience with bottom navigation.
-   Web uses a left navigation rail/sidebar and a focused content
    canvas.
-   Use consistent spacing, clear hierarchy, rounded cards, restrained
    shadows, and generous whitespace.
-   Large, accessible tap targets (minimum 44×44 CSS px; larger for
    young children).
-   Support portrait and landscape where practical.
-   Avoid dense dashboards for children; progressively reveal advanced
    controls.

------------------------------------------------------------------------

## 5. Screen inventory and UX requirements

Implement the following screens. The generated visual reference is a
moodboard, not a pixel-perfect specification. Build real, responsive,
accessible UI components from this document.

### 5.1 Welcome / brand screen

-   Large illuminated Tamil hero glyph and wordmark.
-   Short promise and "Start learning" action.
-   Language selection.
-   Subtle cultural motifs; avoid clutter.

### 5.2 Onboarding --- learner profile

-   Choose learner mode / age band.
-   Choose proficiency level.
-   Choose interface language (English first; architecture must allow
    more).
-   Choose learning goal: read, speak, write, family/heritage, travel,
    school, literature, or explore.
-   Optional placement check.
-   Explain privacy and parent/guardian setup for child profiles.

### 5.3 Home dashboard

-   Personalized greeting and "Continue learning".
-   Daily goal, progress, and review queue.
-   Today's Tamil word with audio.
-   Learning path cards.
-   Age-appropriate layout density.
-   Quick access to letters, words, speaking, and saved items.

### 5.4 Tamil alphabet chart

-   Tabs/filters for உயிர், மெய், உயிர்மெய், ஆய்தம்.
-   Conventional 247 chart with clear grouping and explanatory labels.
-   Search and tap-to-hear.
-   Tap a glyph to open its detail/lesson.
-   Pronunciation hints. (Product decision: romanization is not shown on
    screen. Letters and words display Tamil script only. Romanization data
    stays in the code for later use, not in the UI.)
-   Zoom-friendly grid and printable chart view.

### 5.5 Letter detail / lesson

-   One large accurate Tamil glyph with optional 3D gold hero treatment.
-   Sound, mouth/pronunciation guidance, and audio replay.
-   Animated stroke order and tracing canvas.
-   Similar-looking letter comparisons.
-   Example words with meaning and images.
-   Listen, trace, identify, and quick quiz actions.

### 5.6 Vocabulary Atlas

-   Search field with Tamil/transliteration/meaning modes.
-   Category chips and proficiency filters.
-   Word list with Tamil headword, meaning, audio, and level.
-   Word detail panel with examples, related words, register, dialect,
    and sources.
-   Save to personal list.

### 5.7 Practice & games

-   Letter recognition, word match, spelling, listening, dictation,
    sentence builder, and flashcards.
-   Adapt challenge to learner mode.
-   Clear feedback, hints, and retry.
-   No punitive countdowns for young children.

### 5.8 Speaking & pronunciation studio

-   Listen to a native/reviewed recording.
-   Record learner audio with explicit microphone permission.
-   Playback and self-assessment.
-   Speech recognition is optional and must clearly communicate its
    limitations.
-   Never label an accent as inferior; focus on intelligibility and
    learning goals.

### 5.9 Reading library

-   Graded stories, dialogues, poems, and passages.
-   Adjustable text size, line spacing, and transliteration.
-   Tap any word for meaning/audio.
-   Comprehension questions and bookmarks.
-   Content labels for age, level, genre, and source/license.

### 5.10 Grammar & expert studio

-   Grammar topic navigation.
-   Word roots, morphology, derivation, compounds, idioms, etymology,
    prosody, dialects, and literary analysis.
-   Searchable examples and cross-links to the Vocabulary Atlas.
-   Advanced tables and corpus/reference views.
-   Clearly mark scholarly interpretation vs established facts.

### 5.11 Progress & learning analytics

-   Skills map: script, vocabulary, listening, speaking, reading,
    writing, grammar.
-   Accuracy and retention trends.
-   Completed lessons and review recommendations.
-   Personal goals; avoid misleading "fluency percentage" claims.

### 5.12 Profile, settings & parent area

-   Learner profiles and proficiency settings.
-   Theme, font size, audio, motion, and language settings.
-   Download/offline management.
-   Privacy, consent, data export/delete.
-   Parent/guardian controls for child accounts.
-   Notification controls.

### 5.13 Admin / content editor (web)

-   Create and edit letters, words, audio, examples, lessons, and
    categories.
-   Review queue and contributor workflow.
-   Source and license tracking.
-   Version history, approvals, and audit log.
-   Bulk import/export with validation.
-   Do not publish unreviewed linguistic content as authoritative.

------------------------------------------------------------------------

## 6. Navigation and information architecture

### Mobile bottom navigation

-   Home
-   Learn
-   Explore
-   Progress
-   Profile

Within **Learn**: Letters, Words, Listening, Speaking, Reading,
Grammar.\
Within **Explore**: Vocabulary Atlas, Stories, Culture, Expert Studio.

### Web navigation

-   Home
-   Learning paths
-   Alphabet chart
-   Vocabulary Atlas
-   Practice
-   Reading library
-   Grammar & Expert Studio
-   Progress
-   Profile/settings

Admin/content tools are a separate role-protected area.

------------------------------------------------------------------------

## 7. Technical architecture

Use a modular architecture that supports web and native mobile clients,
offline learning, and future expansion. Keep the stack in a small number
of clearly separated packages.

### Recommended baseline

-   **Web:** Next.js + TypeScript.
-   **Mobile:** Expo / React Native + TypeScript.
-   **Backend API:** Python FastAPI, versioned REST API.
-   **Primary production database:** PostgreSQL.
-   **Local/offline storage:** SQLite on mobile and IndexedDB on web
    where appropriate.
-   **Cache / background jobs:** add only when justified by scale.
-   **Media storage:** object storage/CDN for audio, illustrations, and
    lesson media.
-   **Authentication:** secure email/social sign-in with age-appropriate
    flows; do not require a child to provide unnecessary personal
    information.
-   **API documentation:** OpenAPI generated from FastAPI.
-   **Testing:** unit, integration, accessibility, visual regression,
    and end-to-end tests.

If the project already has a working stack, inspect it before
introducing replacements. Do not rewrite functioning infrastructure
merely to match this recommendation.

### Suggested repository structure

``` text
tamizh/
  apps/
    web/
    mobile/
    api/
    admin/
  packages/
    design-system/
    shared-types/
    tamil-content/
    learning-engine/
    api-client/
  docs/
    product/
    architecture/
    content-guidelines/
  infra/
  scripts/
  CLAUDE.md
```

Adapt to the existing repository rather than forcing this exact layout.

### Core backend domains

-   Identity and learner profiles.
-   Age/proficiency preferences.
-   Curriculum and learning paths.
-   Letters and script metadata.
-   Vocabulary and dictionary entries.
-   Examples, translations, and media.
-   Lessons, exercises, and assessments.
-   Spaced repetition and review scheduling.
-   Progress and analytics.
-   Reading library.
-   Content contribution and editorial review.
-   Notifications and offline synchronization.
-   Parent/guardian controls and consent.

### API shape (illustrative)

All endpoints are versioned under `/api/v1`. Use pagination, validation,
consistent error objects, authentication, and authorization.

``` text
GET    /api/v1/learners/me
PATCH  /api/v1/learners/me/preferences
GET    /api/v1/paths
GET    /api/v1/paths/{path_id}
GET    /api/v1/letters
GET    /api/v1/letters/{letter_id}
GET    /api/v1/letters/{letter_id}/examples
GET    /api/v1/words
GET    /api/v1/words/{word_id}
GET    /api/v1/search?q={query}&mode={tamil|transliteration|meaning}
GET    /api/v1/lessons/recommended
GET    /api/v1/lessons/{lesson_id}
POST   /api/v1/lessons/{lesson_id}/attempts
GET    /api/v1/reviews/due
POST   /api/v1/reviews/attempts
GET    /api/v1/progress/summary
GET    /api/v1/library/items
GET    /api/v1/library/items/{item_id}
POST   /api/v1/bookmarks
DELETE /api/v1/bookmarks/{bookmark_id}
POST   /api/v1/media/upload-url
GET    /api/v1/admin/content/review-queue
POST   /api/v1/admin/content/{content_id}/approve
```

The API must return learner-appropriate recommendations without
hard-coding age rules into the UI. Enforce permissions on the server.

------------------------------------------------------------------------

## 8. Data model essentials

Design normalized, extensible schemas. Suggested entities:

-   `users`
-   `learner_profiles`
-   `learner_preferences`
-   `guardian_links`
-   `learning_paths`
-   `learning_path_steps`
-   `letters`
-   `letter_groups`
-   `letter_combinations`
-   `words`
-   `word_meanings`
-   `word_forms`
-   `word_relations`
-   `word_examples`
-   `word_categories`
-   `dialects`
-   `content_sources`
-   `content_reviews`
-   `media_assets`
-   `lessons`
-   `lesson_items`
-   `exercises`
-   `exercise_attempts`
-   `review_cards`
-   `review_events`
-   `bookmarks`
-   `reading_items`
-   `reading_annotations`
-   `progress_snapshots`
-   `audit_events`

Use UTF-8 throughout. Normalize Tamil Unicode consistently (NFC at
ingestion and search boundaries where appropriate); preserve the
original submitted text for audit where needed. Never strip combining
marks or pulli. Store transliteration separately from Tamil script.
Store content provenance and licensing metadata.

------------------------------------------------------------------------

## 9. Tamil language quality and content governance

This is a language-learning product; linguistic correctness is a release
blocker.

-   Have Tamil language educators or qualified reviewers validate the
    alphabet chart, letter names, pronunciation, grammar, example
    sentences, and translations.
-   Prefer human-reviewed audio from proficient/native Tamil speakers.
-   Record dialect, region, register, and source where applicable.
-   Distinguish spoken Tamil from written/literary Tamil.
-   Avoid presenting one dialect as the only correct spoken form.
-   Clearly label regional variants and colloquial usage.
-   Never fabricate etymology or claim certainty where scholarly sources
    disagree.
-   Keep a correction/report mechanism and visible review status.
-   Use only content with appropriate licenses or permission; track
    attribution and source URLs.
-   Build automated validation for Unicode, duplicate entries, missing
    metadata, and broken media links.

------------------------------------------------------------------------

## 10. Accessibility, privacy, and safety

-   Target WCAG 2.2 AA for web.
-   Screen-reader labels for every interactive Tamil glyph and control.
-   Keyboard navigation and visible focus states.
-   Adjustable text size and line spacing.
-   Captions/transcripts for audio content.
-   Reduced motion and low-power modes.
-   Strong contrast; do not put essential text inside decorative images.
-   Child accounts must be private by default, with guardian consent and
    controls where required by applicable law.
-   Collect the minimum personal data needed.
-   No public profiles or direct messaging for children.
-   Secure media uploads and moderation for any user-submitted content.
-   Provide clear privacy, retention, export, and deletion flows.
-   Review applicable child privacy laws for every launch market before
    release.

------------------------------------------------------------------------

## 11. Performance and offline requirements

-   Core alphabet chart and saved lessons should work offline.
-   Cache downloaded lesson text and audio with explicit storage
    controls.
-   Sync progress safely when connectivity returns; resolve conflicts
    predictably.
-   Lazy-load large vocabulary lists and media.
-   Optimize 3D effects and animations for low-end devices.
-   Set performance budgets and test on real mobile hardware.
-   Never make the user wait for a decorative animation before
    continuing.

------------------------------------------------------------------------

## 12. Quality assurance and acceptance criteria

A release is not complete until:

1.  All 247 conventional chart entries are represented accurately and
    grouped correctly, with the chart methodology explained.
2.  Every displayed Tamil glyph renders correctly on supported platforms
    and screen sizes.
3.  Search works for Tamil script, transliteration, and meaning.
4.  A child, beginner, intermediate learner, and expert see meaningfully
    different onboarding, recommendations, and content density.
5.  Users can change age mode/proficiency preferences without losing
    progress.
6.  Every published word has reviewed core meaning and provenance
    metadata.
7.  Audio controls, tracing, practice, and progress flows work
    end-to-end.
8.  Offline lessons and progress sync behave reliably.
9.  Reduced-motion, screen-reader, keyboard, and high-contrast checks
    pass.
10. Child privacy and guardian flows are tested before child-mode
    launch.
11. API validation, authorization, rate limits, and audit logging are
    covered.
12. No fabricated translations, pronunciation claims, or etymologies are
    shipped.

------------------------------------------------------------------------

## 13. Implementation plan for Claude Code

Work incrementally. Do not generate the entire application in one
unreviewable pass.

### Phase 0 --- Inspect and plan

-   Inspect repository, package manager, existing code, and conventions.
-   Confirm actual app stack and adapt this document to it.
-   Create a concise implementation plan and list assumptions.
-   Do not overwrite unrelated projects or files.

### Phase 1 --- Design foundation

-   Build design tokens, typography, color themes, responsive layout,
    navigation, buttons, cards, inputs, dialogs, and accessibility
    primitives.
-   Build a Tamil glyph rendering test page before designing the full
    alphabet chart.
-   Verify fonts and Unicode behavior on target platforms.

### Phase 2 --- High-fidelity UI prototype

Implement the welcome, onboarding, home, alphabet chart, letter detail,
and Vocabulary Atlas screens using realistic sample content clearly
marked as demo data.

### Phase 3 --- Learning engine

Implement lessons, exercises, review scheduling, progress, and
learner-level adaptation.

### Phase 4 --- Content and API

Implement data models, API endpoints, content ingestion, editorial
review, search, and media management.

### Phase 5 --- Advanced learning

Add speaking studio, reading library, grammar, expert studio, and AI
tutor with grounded content retrieval.

### Phase 6 --- Offline, accessibility, security

Add offline packs, sync, accessibility testing, child-safe account
flows, and security hardening.

### Phase 7 --- Release readiness

Add analytics, observability, localization, automated test coverage,
performance checks, and deployment documentation.

### Claude Code working rules

-   Read this file before making architectural or design decisions.
-   Inspect existing code before changing it.
-   Prefer small, testable changes and reusable components.
-   Keep business logic out of presentation components.
-   Use strict TypeScript and typed API contracts.
-   Add tests with each feature.
-   Do not invent linguistic content and present it as authoritative.
-   Use sample data only when clearly labeled.
-   Keep secrets out of source control.
-   Update this document when a product decision materially changes.
-   At the end of each phase, report files changed, tests run, known
    limitations, and next steps.

------------------------------------------------------------------------

## 14. Visual reference

A generated UI concept board is supplied separately as a visual
reference. It illustrates: - Brand / welcome hero. - Age and proficiency
onboarding. - Learner dashboard. - Glowing Tamil alphabet chart. -
Letter lesson and tracing. - Vocabulary Atlas. - Expert Studio.

Use it for visual direction only. Recreate the screens as real
responsive components; do not use the collage as a full-screen
background or treat its generated text as authoritative Tamil content.
All Tamil letters, labels, and word examples in the actual app must be
checked by a qualified Tamil reviewer.
