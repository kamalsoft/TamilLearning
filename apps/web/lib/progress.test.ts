import { describe, expect, it } from "vitest";
import { summarize } from "./progress";

describe("summarize", () => {
  it("counts started, strong and due items by area", () => {
    const now = 1_000;
    const s = summarize(
      {
        "mei:k": { ef: 2.5, interval: 16, reps: 5, due: 2_000 },
        "uyir:a": { ef: 2.5, interval: 6, reps: 2, due: 500 },
        "word:maram": { ef: 2.5, interval: 1, reps: 0, due: 2_000 },
      },
      now,
    );
    expect(s.letters.total).toBe(247);
    expect(s.letters.started).toBe(2);
    expect(s.letters.strong).toBe(1);
    expect(s.letters.due).toBe(1);
    expect(s.words.started).toBe(1);
    expect(s.words.due).toBe(0);
  });
});
