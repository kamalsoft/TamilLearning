# Contributing to TAMIZH

Read `CLAUDE_TAMIZH.md` (product and language rules) and `docs/REQUIREMENTS.md` before changing learning content or UI.

## Layout

```
CLAUDE_TAMIZH.md            product + design source of truth
docs/                       requirements and backlog
apps/web/
  app/                      routes (UI only; no business logic)
  components/               shared UI components
  content/                  versioned learning content (JSON)
    words.json
    lessons/*.json
  lib/
    content/                schema + validators for content/
    tamil/                  Tamil script data (alphabet chart)
    practice/               quiz builders and spaced-repetition scheduling
    vocab/                  vocabulary search and seed loader
    audio/                  text-to-speech and recording helpers
    progress.ts, profile.ts per-browser learner state
```

Keep business logic in `lib/`. Components render and call it.

## Adding vocabulary

1. Add an entry to `apps/web/content/words.json`. Give it a unique lowercase-kebab `id`.
2. Fill every field: Tamil headword in Unicode NFC, meaning, `category`, `level`, `partOfSpeech`, `source`, `license`.
3. Set `demo: true` and `reviewStatus: "unreviewed"` unless a qualified Tamil reviewer has signed off. Demo content can never be `reviewed`.
4. Run `npm run validate:content` from `apps/web`.

## Adding a lesson

1. Create `apps/web/content/lessons/<id>.json` with `schemaVersion: 1`.
2. List only word IDs that exist in `words.json`.
3. Run `npm run validate:content`. Validation fails on unknown word IDs.

## Review status

- `unreviewed`: may be shown only with a visible "Demo · unreviewed" or draft label.
- `reviewed`: a qualified Tamil reviewer has checked the Tamil, meaning, and any audio. Record the reviewer's name in `source`.

Do not invent Tamil sentences, etymologies, or grammar claims. Leave them out and ask for a reviewer.

## Schema changes

Bump `SCHEMA_VERSION` in `lib/content/schema.ts`, update the validators, and update the tests in the same change.

## Checks before opening a pull request

From `apps/web`:

```
npm ci
npm run lint
npx tsc --noEmit
npm test
npm run validate:content
npm run build
```

CI runs the same steps on every pull request.

## Romanization

Romanization is not shown in the UI (see `CLAUDE_TAMIZH.md` §5.4). Keep the `translit` data; do not display it.
