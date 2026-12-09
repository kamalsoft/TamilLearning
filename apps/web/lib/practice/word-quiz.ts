import { buildChoice, type Question } from "./quiz";
import type { WordEntry } from "../vocab/seed";

// Question: "what does this word mean?" Distractor meanings must differ from the target's.
export function buildWordQuestion(target: WordEntry, pool: WordEntry[], rng: () => number): Question<WordEntry> {
  return buildChoice(target, pool, (w) => w.meaning, rng);
}
