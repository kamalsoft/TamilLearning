// SM-2 spaced repetition (SuperMemo 2). Pure functions; no storage here.
// A wrong answer is graded as quality 2 (interval resets to 1 day, ease drops).
// A right answer is graded as quality 4 (ease unchanged, interval grows).

export interface Card {
  ef: number; // ease factor, never below MIN_EF
  interval: number; // days until next review
  reps: number; // consecutive successful reviews
  due: number; // epoch ms
}
export type ReviewState = Record<string, Card>;

export const DAY_MS = 86_400_000;
export const START_EF = 2.5;
export const MIN_EF = 1.3;
export const QUALITY_CORRECT = 4;
export const QUALITY_WRONG = 2;

export function nextCard(prev: Card | undefined, quality: number, now: number): Card {
  const q = Math.min(5, Math.max(0, quality));
  const ef0 = prev?.ef ?? START_EF;
  const ef = Math.max(MIN_EF, ef0 + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)));
  if (q < 3) return { ef, reps: 0, interval: 1, due: now + DAY_MS };
  const reps = (prev?.reps ?? 0) + 1;
  const interval = reps === 1 ? 1 : reps === 2 ? 6 : Math.round((prev?.interval ?? 1) * ef);
  return { ef, reps, interval, due: now + interval * DAY_MS };
}

export function grade(state: ReviewState, id: string, correct: boolean, now: number): ReviewState {
  return { ...state, [id]: nextCard(state[id], correct ? QUALITY_CORRECT : QUALITY_WRONG, now) };
}

const isDue = (state: ReviewState, id: string, now: number) => !state[id] || state[id].due <= now;
const easeOf = (state: ReviewState, id: string) => state[id]?.ef ?? START_EF;

// Due items first, then the hardest (lowest ease) first. Fills up to n even when nothing is due.
export function pickSession(ids: string[], state: ReviewState, now: number, n: number): string[] {
  return [...ids]
    .sort((a, b) => {
      const d = Number(!isDue(state, a, now)) - Number(!isDue(state, b, now));
      return d !== 0 ? d : easeOf(state, a) - easeOf(state, b);
    })
    .slice(0, n);
}
