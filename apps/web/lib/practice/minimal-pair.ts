// Minimal-pair listening: hear one word of a pair, choose which one it was.
export interface PairSide {
  tamil: string;
  gloss: string; // English gloss shown after answering
}

export interface MinimalPair {
  id: string;
  contrast: string; // e.g. "retroflex ள vs dental ல"
  a: PairSide;
  b: PairSide;
  source: string;
  license: string;
  demo: boolean;
  reviewStatus: "unreviewed" | "reviewed";
}

export interface PairQuestion {
  pair: MinimalPair;
  target: "a" | "b"; // the side the learner hears
}

export function buildPairQuestion(pair: MinimalPair, rng: () => number): PairQuestion {
  return { pair, target: rng() < 0.5 ? "a" : "b" };
}

export function isCorrectChoice(q: PairQuestion, chosen: "a" | "b"): boolean {
  return chosen === q.target;
}
