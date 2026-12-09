---
name: tamizh-tamil-text
description: Use when writing or changing any Tamil script text, glyph, letter table, romanization, or Unicode handling in the TAMIZH app.
---

# Tamil text rules (TAMIZH)

Source of truth: `CLAUDE_TAMIZH.md` sections 3, 8, 9.

- Build Tamil letters from Unicode code points. Never retype or retouch glyphs by hand.
  - Pulli (mei) = consonant + U+0BCD. Vowel signs: ா ி ீ ு ூ ெ ே ை ொ ோ ௌ (U+0BBE–U+0BCC).
  - Aytham = U+0B83 (ஃ).
- Store and compare Tamil in NFC (`.normalize("NFC")`) at ingestion and search boundaries. Keep the submitted original for audit where needed.
- Never strip combining marks or pulli. Never split grapheme clusters or reverse Unicode text.
- Store transliteration separately from Tamil script. Fold diacritics only for Latin transliteration search, never for Tamil search.
- Render Tamil with Noto Sans Tamil (`next/font/google`, `subsets: ["tamil"]`). Never render Tamil letterforms in a Latin decorative font.
- The 247 conventional chart = 12 uyir + 18 mei + 1 aytham + 216 uyirmei (18 × 12). Any change to it must keep that count; `lib/tamil/alphabet.test.ts` enforces it.
- Romanization is a **draft convention** until a qualified Tamil reviewer signs off. Show it with a visible "draft" label. Do not present it as authoritative pronunciation.
- Pronunciation: use the device text-to-speech (`ta-IN`) only, and say so in the UI. Do not claim reviewed native audio.
- Do not invent etymology, grammar rules, or translations. If unsure, mark the item unreviewed.
