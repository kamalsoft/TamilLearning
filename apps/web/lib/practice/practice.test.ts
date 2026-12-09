import { describe, expect, it } from "vitest";
import { ALPHABET } from "../tamil/alphabet";
import { grade, pickSession, type ReviewState } from "./leitner";
import { buildQuestion } from "./quiz";

const DAY = 86_400_000;
const seq = (...xs: number[]) => { let i = 0; return () => xs[i++ % xs.length]; };

describe("leitner", () => {
  it("moves up on correct and resets on wrong", () => {
    let s: ReviewState = {};
    s = grade(s, "a", true, 0);
    expect(s.a.box).toBe(1);
    s = grade(s, "a", true, 0);
    expect(s.a.box).toBe(2);
    s = grade(s, "a", false, 0);
    expect(s.a.box).toBe(1);
  });
  it("caps at box 5 and schedules review gaps", () => {
    let s: ReviewState = {};
    for (let i = 0; i < 9; i++) s = grade(s, "a", true, 0);
    expect(s.a.box).toBe(5);
    expect(s.a.due).toBe(16 * DAY);
  });
  it("puts unseen and due items first in a session", () => {
    const now = 100 * DAY;
    const state: ReviewState = {
      seen_future: { box: 3, due: now + DAY },
      seen_due: { box: 4, due: now - 1 },
    };
    const picked = pickSession(["seen_future", "seen_due", "unseen"], state, now, 3);
    expect(picked).toEqual(["unseen", "seen_due", "seen_future"]);
  });
});

describe("quiz questions", () => {
  const pool = ALPHABET.filter((l) => l.kind === "mei");
  it("has the target plus three distinct distractors", () => {
    const q = buildQuestion(pool[0], pool, seq(0.1, 0.7, 0.3, 0.9, 0.5));
    expect(q.options).toHaveLength(4);
    expect(q.options.some((o) => o.id === pool[0].id)).toBe(true);
    expect(new Set(q.options.map((o) => o.romanization)).size).toBe(4);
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
