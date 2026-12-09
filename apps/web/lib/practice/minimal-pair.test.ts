import { describe, expect, it } from "vitest";
import { buildPairQuestion, isCorrectChoice, type MinimalPair } from "./minimal-pair";

const pair: MinimalPair = {
  id: "example",
  contrast: "example contrast",
  a: { tamil: "கால்", gloss: "leg" },
  b: { tamil: "கல்", gloss: "stone" },
  source: "test fixture",
  license: "internal-test",
  demo: true,
  reviewStatus: "unreviewed",
};

describe("minimal pairs", () => {
  it("picks a side from the random source", () => {
    expect(buildPairQuestion(pair, () => 0.2).target).toBe("a");
    expect(buildPairQuestion(pair, () => 0.8).target).toBe("b");
  });
  it("checks the chosen side", () => {
    const q = buildPairQuestion(pair, () => 0.2);
    expect(isCorrectChoice(q, "a")).toBe(true);
    expect(isCorrectChoice(q, "b")).toBe(false);
  });
});
