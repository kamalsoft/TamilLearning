// XP ranks for the Command Center. Thresholds are a product choice; change them here only.
export const RANKS = [
  { name: "Seedling", min: 0 },
  { name: "Sprout", min: 100 },
  { name: "Learner", min: 300 },
  { name: "Scholar", min: 700 },
  { name: "Master", min: 1500 },
] as const;

export const XP_CORRECT = 10;
export const XP_WRONG = 2;

export function rankFor(xp: number) {
  let i = 0;
  while (i + 1 < RANKS.length && xp >= RANKS[i + 1].min) i++;
  const current = RANKS[i];
  const next = RANKS[i + 1] ?? null;
  const span = next ? next.min - current.min : 1;
  const progress = next ? Math.min(1, (xp - current.min) / span) : 1;
  return { name: current.name, next: next?.name ?? null, toNext: next ? next.min - xp : 0, progress };
}
