import { describe, expect, it } from "vitest";
import { DAY_MS, MIN_EF, START_EF, grade, nextCard, pickSession, type ReviewState } from "./sm2";

const now = 1_000 * DAY_MS;

describe("SM-2 intervals", () => {
  it("first correct review is one day, second is six days, then grows by ease", () => {
    let c = nextCard(undefined, 4, now);
    expect(c.reps).toBe(1);
    expect(c.interval).toBe(1);
    c = nextCard(c, 4, now);
    expect(c.interval).toBe(6);
    c = nextCard(c, 4, now);
    expect(c.interval).toBe(Math.round(6 * START_EF));
  });

  it("a wrong answer resets repetitions and interval to one day", () => {
    let c = nextCard(undefined, 4, now);
    c = nextCard(c, 4, now);
    c = nextCard(c, 2, now);
    expect(c.reps).toBe(0);
    expect(c.interval).toBe(1);
    expect(c.due).toBe(now + DAY_MS);
  });

  it("wrong answers lower ease, but never below the minimum", () => {
    let c = nextCard(undefined, 2, now);
    for (let i = 0; i < 50; i++) c = nextCard(c, 2, now);
    expect(c.ef).toBe(MIN_EF);
  });

  it("correct answers at quality 4 leave ease unchanged", () => {
    expect(nextCard(undefined, 4, now).ef).toBeCloseTo(START_EF, 10);
  });
});

describe("grade and session ordering", () => {
  it("records a card per item", () => {
    const s = grade({}, "maram", true, now);
    expect(s.maram.reps).toBe(1);
  });

  it("puts due items first, and among them the hardest first", () => {
    const state: ReviewState = {
      easy_due: { ef: 2.9, interval: 6, reps: 3, due: now - 1 },
      hard_due: { ef: 1.5, interval: 1, reps: 0, due: now - 1 },
      not_due: { ef: 1.3, interval: 6, reps: 2, due: now + DAY_MS },
    };
    expect(pickSession(["not_due", "easy_due", "hard_due"], state, now, 3)).toEqual(["hard_due", "easy_due", "not_due"]);
  });

  it("treats unseen items as due", () => {
    expect(pickSession(["new", "seen"], { seen: { ef: 2.5, interval: 6, reps: 2, due: now + DAY_MS } }, now, 1)).toEqual(["new"]);
  });
});
