import { describe, expect, it } from "vitest";
import { DEFAULT_PROFILE, parseProfile, parseProfileJson, resolveTheme } from "./profile";

describe("profile", () => {
  it("falls back to defaults for bad values", () => {
    const p = parseProfile({ ageMode: "robot", theme: 5, largeText: "yes", savedWords: [1, "maram"] });
    expect(p.ageMode).toBe(DEFAULT_PROFILE.ageMode);
    expect(p.theme).toBe("system");
    expect(p.largeText).toBe(false);
    expect(p.savedWords).toEqual(["maram"]);
  });
  it("survives corrupt JSON", () => {
    expect(parseProfileJson("{not json")).toEqual(DEFAULT_PROFILE);
    expect(parseProfileJson(null)).toEqual(DEFAULT_PROFILE);
  });
  it("resolves system theme from preference", () => {
    expect(resolveTheme("system", true)).toBe("royal-night");
    expect(resolveTheme("system", false)).toBe("palm-leaf");
    expect(resolveTheme("high-contrast", false)).toBe("high-contrast");
  });
});

describe("letter review state", () => {
  it("keeps valid cards and drops malformed ones", () => {
    const p = parseProfile({ letterReview: { ka: { box: 2, due: 5 }, bad: { box: 9, due: 1 }, worse: "x" } });
    expect(p.letterReview).toEqual({ ka: { box: 2, due: 5 } });
  });
});
