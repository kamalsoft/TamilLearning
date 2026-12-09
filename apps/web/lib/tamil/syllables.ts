// Splits a Tamil word into syllables from its code points (no transliteration).
// A syllable is a vowel letter, or a consonant with its vowel sign (or none, meaning அ).
// A dead consonant (ends with pulli ்) closes the syllable before it, so அம்மா → அம் · மா.
const VOWEL_LETTER = /[அ-ஔ]/;
const CONSONANT = /[க-ஹ]/;
const VOWEL_SIGN = /[ா-ௌ]/;
const PULLI = "்";

export function splitSyllables(word: string): string[] {
  const units: string[] = [];
  for (const ch of word.normalize("NFC")) {
    const last = units[units.length - 1];
    if (last !== undefined && VOWEL_SIGN.test(ch) && CONSONANT.test(last[0]) && !last.includes(PULLI)) {
      units[units.length - 1] = last + ch; // vowel sign joins its consonant
    } else if (last !== undefined && ch === PULLI && CONSONANT.test(last[0])) {
      units[units.length - 1] = last + ch; // pulli closes the consonant
    } else if (CONSONANT.test(ch) || VOWEL_LETTER.test(ch) || ch === "ஃ") {
      units.push(ch);
    } else if (last !== undefined) {
      units[units.length - 1] = last + ch; // anything else stays with the previous unit
    } else {
      units.push(ch);
    }
  }
  // A unit ending in pulli is a dead consonant: it closes the syllable before it.
  const out: string[] = [];
  for (const u of units) {
    if (u.endsWith(PULLI) && out.length > 0) out[out.length - 1] += u;
    else out.push(u);
  }
  return out;
}
