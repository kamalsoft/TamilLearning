import type { ReviewState } from "./srs/sm2";
import { ALPHABET } from "./tamil/alphabet";
import { DEMO_WORDS } from "./vocab/seed";

export interface Tally {
  started: number; // seen at least once
  strong: number; // reached the top box
  due: number; // due for review now (includes unseen-to-date items)
  total: number;
}

// "Strong" = recalled correctly this many times in a row.
const STRONG_REPS = 5;

const tally = (ids: string[], review: ReviewState, now: number): Tally => ({
  total: ids.length,
  started: ids.filter((id) => review[id]).length,
  strong: ids.filter((id) => (review[id]?.reps ?? 0) >= STRONG_REPS).length,
  due: ids.filter((id) => review[id] && review[id].due <= now).length,
});

export function summarize(review: ReviewState, now: number) {
  const letterIds = ALPHABET.map((l) => l.id);
  const wordIds = DEMO_WORDS.map((w) => `word:${w.id}`);
  return { letters: tally(letterIds, review, now), words: tally(wordIds, review, now) };
}
