import { describe, expect, it } from "vitest";
import { ALPHABET } from "../tamil/alphabet";
import { buildQuestion } from "./quiz";

const seq = (...xs: number[]) => { let i = 0; return () => xs[i++ % xs.length]; };

describe("quiz questions", () => {
  const pool = ALPHABET.filter((l) => l.kind === "mei");
  it("has the target plus three distinct distractors", () => {
    const q = buildQuestion(pool[0], pool, seq(0.1, 0.7, 0.3, 0.9, 0.5));
    expect(q.options).toHaveLength(4);
    expect(q.options.some((o) => o.id === pool[0].id)).toBe(true);
    expect(new Set(q.options.map((o) => o.glyph)).size).toBe(4);
  });
  it("works for a single-letter kind by drawing distractors from the whole chart", () => {
    const aytham = ALPHABET.find((l) => l.kind === "aytham")!;
    const q = buildQuestion(aytham, ALPHABET, seq(0.2, 0.4, 0.6, 0.8));
    expect(q.options).toHaveLength(4);
  });
});

describe("word quiz", () => {
  it("offers the target meaning plus three distinct other meanings", async () => {
    const { DEMO_WORDS } = await import("../vocab/seed");
    const { buildWordQuestion } = await import("./word-quiz");
    const q = buildWordQuestion(DEMO_WORDS[0], DEMO_WORDS, seq(0.3, 0.6, 0.9, 0.1, 0.4));
    expect(q.options).toHaveLength(4);
    expect(new Set(q.options.map((o) => o.meaning)).size).toBe(4);
    expect(q.options.some((o) => o.id === DEMO_WORDS[0].id)).toBe(true);
  });
});

describe("word drill modes", () => {
  it("labels options by the answer type for each mode", async () => {
    const { DEMO_WORDS } = await import("../vocab/seed");
    const { buildWordQuestion } = await import("./word-quiz");
    const meaningToTamil = buildWordQuestion(DEMO_WORDS[0], DEMO_WORDS, seq(0.2, 0.5, 0.8, 0.3), "meaning-to-tamil");
    expect(new Set(meaningToTamil.options.map((o) => o.tamil)).size).toBe(4);
    const listening = buildWordQuestion(DEMO_WORDS[0], DEMO_WORDS, seq(0.2, 0.5, 0.8, 0.3), "listening-to-meaning");
    expect(new Set(listening.options.map((o) => o.meaning)).size).toBe(4);
  });
});
