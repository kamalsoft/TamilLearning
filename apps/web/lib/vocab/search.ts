import type { Level, WordEntry } from "./seed";

export type SearchMode = "any" | "tamil" | "transliteration" | "meaning";

export interface SearchOptions {
  query: string;
  mode: SearchMode;
  category?: string; // undefined or "All" = no filter
  level?: Level; // undefined = no filter
}

// Latin transliteration only: drop combining marks so "tamarai" matches "tāmarai".
const foldLatin = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export function searchWords(words: WordEntry[], o: SearchOptions): WordEntry[] {
  const q = o.query.trim().normalize("NFC");
  const qLatin = foldLatin(q);
  const qMeaning = q.toLowerCase();

  return words.filter((x) => {
    if (o.category && o.category !== "All" && x.category !== o.category) return false;
    if (o.level && x.level !== o.level) return false;
    if (!q) return true;
    const tamil = x.tamil.normalize("NFC").includes(q);
    const translit = foldLatin(x.translit).includes(qLatin);
    const meaning = x.meaning.toLowerCase().includes(qMeaning);
    switch (o.mode) {
      case "tamil": return tamil;
      case "transliteration": return translit;
      case "meaning": return meaning;
      default: return tamil || translit || meaning;
    }
  });
}
