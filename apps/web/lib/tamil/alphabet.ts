// The conventional 247-letter chart: 12 uyir + 18 mei + 216 uyirmei + 1 aytham.
// Built from Unicode code points. Structure and sign placements follow the reference chart
// (ilearntamil.com, "tamil-alphabets-chart"). Romanization is kept as data only; the UI does not show it.

export type LetterKind = "uyir" | "mei" | "uyirmei" | "aytham";
export type ConsonantGroup = "வல்லினம்" | "மெல்லினம்" | "இடையினம்";
export type VowelLength = "short" | "long" | "diphthong";

export interface Letter {
  id: string;
  glyph: string;
  kind: LetterKind;
  romanization: string;
  // Uyir: short, long, or diphthong (ஐ, ஔ), following the Wikipedia article.
  length?: VowelLength;
  // Mei: the consonant group (வல்லினம் hard, மெல்லினம் soft, இடையினம் in-between).
  group?: ConsonantGroup;
  // Uyirmei: the consonant base (with inherent அ) and the vowel sign ("" for அ).
  base?: string;
  sign?: string;
}

const PULLI = "்";
const AYTHAM = "ஃ";

export const VOWELS: { glyph: string; sign: string; roman: string; length: VowelLength }[] = [
  { glyph: "அ", sign: "", roman: "a", length: "short" },
  { glyph: "ஆ", sign: "ா", roman: "ā", length: "long" },
  { glyph: "இ", sign: "ி", roman: "i", length: "short" },
  { glyph: "ஈ", sign: "ீ", roman: "ī", length: "long" },
  { glyph: "உ", sign: "ு", roman: "u", length: "short" },
  { glyph: "ஊ", sign: "ூ", roman: "ū", length: "long" },
  { glyph: "எ", sign: "ெ", roman: "e", length: "short" },
  { glyph: "ஏ", sign: "ே", roman: "ē", length: "long" },
  { glyph: "ஐ", sign: "ை", roman: "ai", length: "diphthong" },
  { glyph: "ஒ", sign: "ொ", roman: "o", length: "short" },
  { glyph: "ஓ", sign: "ோ", roman: "ō", length: "long" },
  { glyph: "ஔ", sign: "ௌ", roman: "au", length: "diphthong" },
];

// Column order of the reference uyirmei table: hard, soft, in-between groups.
export const CONSONANTS: { glyph: string; roman: string; group: ConsonantGroup }[] = [
  { glyph: "க", roman: "k", group: "வல்லினம்" },
  { glyph: "ங", roman: "ṅ", group: "மெல்லினம்" },
  { glyph: "ச", roman: "c", group: "வல்லினம்" },
  { glyph: "ஞ", roman: "ñ", group: "மெல்லினம்" },
  { glyph: "ட", roman: "ṭ", group: "வல்லினம்" },
  { glyph: "ண", roman: "ṇ", group: "மெல்லினம்" },
  { glyph: "த", roman: "t", group: "வல்லினம்" },
  { glyph: "ந", roman: "n", group: "மெல்லினம்" },
  { glyph: "ப", roman: "p", group: "வல்லினம்" },
  { glyph: "ம", roman: "m", group: "மெல்லினம்" },
  { glyph: "ய", roman: "y", group: "இடையினம்" },
  { glyph: "ர", roman: "r", group: "இடையினம்" },
  { glyph: "ல", roman: "l", group: "இடையினம்" },
  { glyph: "வ", roman: "v", group: "இடையினம்" },
  { glyph: "ழ", roman: "ḻ", group: "இடையினம்" },
  { glyph: "ள", roman: "ḷ", group: "இடையினம்" },
  { glyph: "ற", roman: "ṟ", group: "வல்லினம்" },
  { glyph: "ன", roman: "ṉ", group: "மெல்லினம்" },
];

export function buildAlphabet(): Letter[] {
  const letters: Letter[] = [];

  for (const v of VOWELS) {
    letters.push({ id: `uyir:${v.roman}`, glyph: v.glyph, kind: "uyir", romanization: v.roman, length: v.length });
  }

  for (const c of CONSONANTS) {
    letters.push({ id: `mei:${c.roman}`, glyph: c.glyph + PULLI, kind: "mei", romanization: c.roman, group: c.group });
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
        group: c.group,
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

export const CONSONANT_GROUPS: ConsonantGroup[] = ["வல்லினம்", "மெல்லினம்", "இடையினம்"];

// Vowel signs as the reference chart shows them, with where each sits on the consonant.
export const VOWEL_SIGNS: { vowel: string; sign: string; placement: string }[] = [
  { vowel: "அ", sign: "", placement: "No sign: the consonant stands alone (it carries அ)." },
  { vowel: "ஆ", sign: "ா", placement: "After the consonant." },
  { vowel: "இ", sign: "ி", placement: "Curl above the consonant." },
  { vowel: "ஈ", sign: "ீ", placement: "Curl above the consonant." },
  { vowel: "உ", sign: "ு", placement: "Below the consonant; the shape changes with the consonant." },
  { vowel: "ஊ", sign: "ூ", placement: "Below the consonant; the shape changes with the consonant." },
  { vowel: "எ", sign: "ெ", placement: "Before the consonant." },
  { vowel: "ஏ", sign: "ே", placement: "Before the consonant." },
  { vowel: "ஐ", sign: "ை", placement: "Before the consonant." },
  { vowel: "ஒ", sign: "ொ", placement: "Both sides of the consonant." },
  { vowel: "ஓ", sign: "ோ", placement: "Both sides of the consonant." },
  { vowel: "ஔ", sign: "ௌ", placement: "Both sides of the consonant." },
];
