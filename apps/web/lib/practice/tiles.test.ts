import { describe, expect, it } from "vitest";
import { isCorrectOrder, shuffleTiles, tileFeedback } from "./tiles";

const seq = (...xs: number[]) => { let i = 0; return () => xs[i++ % xs.length]; };
const TILES = ["நான்", "தமிழ்", "படிக்கிறேன்"];

describe("tiles", () => {
  it("shuffles into a different order than the answer", () => {
    const out = shuffleTiles(TILES, seq(0.1, 0.9, 0.5));
    expect([...out].sort()).toEqual([...TILES].sort());
    expect(out).not.toEqual(TILES);
  });
  it("terminates on duplicate tiles that cannot be reordered", () => {
    const out = shuffleTiles(["a", "a"], seq(0.5));
    expect(out).toEqual(["a", "a"]);
  });
  it("checks the order and marks each position", () => {
    expect(isCorrectOrder(TILES, TILES)).toBe(true);
    expect(isCorrectOrder(["தமிழ்", "நான்", "படிக்கிறேன்"], TILES)).toBe(false);
    expect(tileFeedback(["நான்", "படிக்கிறேன்", "தமிழ்"], TILES)).toEqual([true, false, false]);
  });
  it("is not correct while the sentence is incomplete", () => {
    expect(isCorrectOrder(["நான்"], TILES)).toBe(false);
  });
});
