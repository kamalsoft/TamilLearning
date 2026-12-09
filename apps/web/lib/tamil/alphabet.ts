// Conventional 247-letter teaching chart: 12 uyir + 18 mei + 1 aytham + 216 uyirmei.
// Glyphs are built from code points. Romanization is a DRAFT convention pending Tamil reviewer sign-off.

export type LetterKind = "uyir" | "mei" | "uyirmei" | "aytham";

export interface Letter {
  id: string;
  glyph: string;
  kind: LetterKind;
  romanization: string;
  // Uyirmei only: the consonant base (with inherent vowel) and the vowel sign.
  // The sign is "" for அ, where the consonant stands alone.
  base?: string;
  sign?: string;
}

const PULLI = "்";
const AYTHAM = "ஃ";

const VOWELS: { glyph: string; sign: string; roman: string }[] = [
  { glyph: "அ", sign: "", roman: "a" },
  { glyph: "ஆ", sign: "ா", roman: "ā" },
  { glyph: "இ", sign: "ி", roman: "i" },
  { glyph: "ஈ", sign: "ீ", roman: "ī" },
  { glyph: "உ", sign: "ு", roman: "u" },
  { glyph: "ஊ", sign: "ூ", roman: "ū" },
  { glyph: "எ", sign: "ெ", roman: "e" },
  { glyph: "ஏ", sign: "ே", roman: "ē" },
  { glyph: "ஐ", sign: "ை", roman: "ai" },
  { glyph: "ஒ", sign: "ொ", roman: "o" },
  { glyph: "ஓ", sign: "ோ", roman: "ō" },
  { glyph: "ஔ", sign: "ௌ", roman: "au" },
];

// Consonant base letters (inherent vowel 'a'), with draft romanization.
const CONSONANTS: { glyph: string; roman: string }[] = [
  { glyph: "க", roman: "k" },
  { glyph: "ங", roman: "ṅ" },
  { glyph: "ச", roman: "c" },
  { glyph: "ஞ", roman: "ñ" },
  { glyph: "ட", roman: "ṭ" },
  { glyph: "ண", roman: "ṇ" },
  { glyph: "த", roman: "t" },
  { glyph: "ந", roman: "n" },
  { glyph: "ப", roman: "p" },
  { glyph: "ம", roman: "m" },
  { glyph: "ய", roman: "y" },
  { glyph: "ர", roman: "r" },
  { glyph: "ல", roman: "l" },
  { glyph: "வ", roman: "v" },
  { glyph: "ழ", roman: "ḻ" },
  { glyph: "ள", roman: "ḷ" },
  { glyph: "ற", roman: "ṟ" },
  { glyph: "ன", roman: "ṉ" },
];

export function buildAlphabet(): Letter[] {
  const letters: Letter[] = [];

  for (const v of VOWELS) {
    letters.push({ id: `uyir:${v.roman}`, glyph: v.glyph, kind: "uyir", romanization: v.roman });
  }

  for (const c of CONSONANTS) {
    letters.push({ id: `mei:${c.roman}`, glyph: c.glyph + PULLI, kind: "mei", romanization: c.roman });
  }

  letters.push({ id: "aytham", glyph: AYTHAM, kind: "aytham", romanization: "ṃ" });

  for (const c of CONSONANTS) {
    for (const v of VOWELS) {
      letters.push({
        id: `uyirmei:${c.roman}:${v.roman}`,
        glyph: c.glyph + v.sign,
        kind: "uyirmei",
        romanization: c.roman + v.roman,
        base: c.glyph,
        sign: v.sign,
      });
    }
  }

  return letters;
}

export const ALPHABET: Letter[] = buildAlphabet();

export const KIND_LABELS: Record<LetterKind, { tamil: string; english: string }> = {
  uyir: { tamil: "உயிர்", english: "Uyir · vowels" },
  mei: { tamil: "மெய்", english: "Mei · consonants" },
  uyirmei: { tamil: "உயிர்மெய்", english: "Uyirmei · combined" },
  aytham: { tamil: "ஆய்தம்", english: "Aytham" },
};
