import type { WordRecord } from "@/lib/content/schema";

// Exact match on the Tamil headword, after Unicode normalization. Returns null when there is no entry yet.
export function lookupWord(words: WordRecord[], token: string): WordRecord | null {
  const t = token.normalize("NFC");
  return words.find((w) => w.tamil.normalize("NFC") === t) ?? null;
}
