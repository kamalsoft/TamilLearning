// Demo vocabulary now lives in content/words.json (validated by `npm run validate:content`).
// DEMO · unreviewed. Replace through the content pipeline after reviewer sign-off.
import wordsFile from "@/content/words.json";
import type { WordRecord } from "@/lib/content/schema";

export type { Level } from "@/lib/content/schema";
export type WordEntry = WordRecord;

export const DEMO_WORDS: WordEntry[] = (wordsFile as { words: WordEntry[] }).words;
export const CATEGORIES = Array.from(new Set(DEMO_WORDS.map((x) => x.category)));
