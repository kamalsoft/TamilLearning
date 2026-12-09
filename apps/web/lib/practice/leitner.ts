// Leitner-style spaced repetition. Box 1..5; a correct answer moves up a box, a wrong one resets to box 1.
// Review gaps: box n is due again after DAYS[n-1] days. Unseen items count as box 0 (most urgent).
export interface Card {
  box: number;
  due: number; // epoch ms
}
export type ReviewState = Record<string, Card>;

const DAY_MS = 86_400_000;
const DAYS = [1, 2, 4, 8, 16] as const;
export const MAX_BOX = DAYS.length;

export function grade(state: ReviewState, id: string, correct: boolean, now: number): ReviewState {
  const prev = state[id]?.box ?? 0;
  const box = correct ? Math.min(prev + 1, MAX_BOX) : 1;
  return { ...state, [id]: { box, due: now + DAYS[box - 1] * DAY_MS } };
}

const isDue = (state: ReviewState, id: string, now: number) => !state[id] || state[id].due <= now;

// Due items first, then by lowest box (unseen = 0). Fills up to n even when nothing is due.
export function pickSession(ids: string[], state: ReviewState, now: number, n: number): string[] {
  return [...ids]
    .sort((a, b) => {
      const dueA = isDue(state, a, now) ? 0 : 1;
      const dueB = isDue(state, b, now) ? 0 : 1;
      if (dueA !== dueB) return dueA - dueB;
      return (state[a]?.box ?? 0) - (state[b]?.box ?? 0);
    })
    .slice(0, n);
}
