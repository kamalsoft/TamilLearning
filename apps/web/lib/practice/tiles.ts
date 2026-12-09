// Word-tile sentence building. Pure logic; the UI only calls these.
export function shuffleTiles(tiles: string[], rng: () => number): string[] {
  if (tiles.length < 2) return [...tiles];
  // Re-shuffle until the order differs from the answer (bounded, so duplicate tiles cannot loop forever).
  for (let attempt = 0; attempt < 20; attempt++) {
    const a = [...tiles];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    if (a.some((t, i) => t !== tiles[i])) return a;
  }
  return [...tiles].reverse();
}

// Per-position result for the learner's answer against the expected order.
export function tileFeedback(placed: string[], expected: string[]): boolean[] {
  return placed.map((t, i) => t === expected[i]);
}

export function isCorrectOrder(placed: string[], expected: string[]): boolean {
  return placed.length === expected.length && tileFeedback(placed, expected).every(Boolean);
}
