import type { Letter } from "../tamil/alphabet";

export interface Question {
  target: Letter;
  options: Letter[]; // includes target, shuffled
}

// Fisher–Yates with an injectable RNG so tests are deterministic.
export function shuffle<T>(items: T[], rng: () => number): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Question: "which glyph is this sound?" Distractors come from `pool`, with a different romanization.
export function buildQuestion(target: Letter, pool: Letter[], rng: () => number, count = 3): Question {
  const distractors = pool.filter((l) => l.id !== target.id && l.romanization !== target.romanization);
  const picked = shuffle(distractors, rng).slice(0, count);
  return { target, options: shuffle([target, ...picked], rng) };
}
