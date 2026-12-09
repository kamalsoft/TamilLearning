import { buildChoice, type Question } from "./quiz";
import type { WordEntry } from "../vocab/seed";

export type DrillMode = "tamil-to-meaning" | "meaning-to-tamil" | "listening-to-meaning";

export const DRILL_MODES: { mode: DrillMode; label: string }[] = [
  { mode: "tamil-to-meaning", label: "Tamil → meaning" },
  { mode: "meaning-to-tamil", label: "Meaning → Tamil" },
  { mode: "listening-to-meaning", label: "Listen → meaning" },
];

// Options are labelled by what the learner must pick: a meaning, or a Tamil word.
export function buildWordQuestion(
  target: WordEntry,
  pool: WordEntry[],
  rng: () => number,
  mode: DrillMode = "tamil-to-meaning",
): Question<WordEntry> {
  const label = mode === "meaning-to-tamil" ? (w: WordEntry) => w.tamil : (w: WordEntry) => w.meaning;
  return buildChoice(target, pool, label, rng);
}
