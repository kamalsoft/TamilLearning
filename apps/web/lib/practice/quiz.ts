import type { Letter } from "../tamil/alphabet";

export interface Question<T = Letter> {
  target: T;
  options: T[]; // includes target, shuffled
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

// Target plus `count` distractors whose label differs from the target's, shuffled.
export function buildChoice<T extends { id: string }>(
  target: T,
  pool: T[],
  label: (t: T) => string,
  rng: () => number,
  count = 3,
): Question<T> {
  const distractors = pool.filter((c) => c.id !== target.id && label(c) !== label(target));
  const picked = shuffle(distractors, rng).slice(0, count);
  return { target, options: shuffle([target, ...picked], rng) };
}

// Question: "which glyph is this sound?"
export function buildQuestion(target: Letter, pool: Letter[], rng: () => number, count = 3): Question<Letter> {
  return buildChoice(target, pool, (l) => l.romanization, rng, count);
}
