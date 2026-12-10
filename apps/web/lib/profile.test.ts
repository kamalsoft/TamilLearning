import { describe, expect, it } from "vitest";
import { DEFAULT_PROFILE, parseProfile, parseProfileJson, resolveTheme } from "./profile";

describe("profile", () => {
  it("falls back to defaults for bad values", () => {
    const p = parseProfile({ ageMode: "robot", theme: 5, largeText: "yes", savedWords: [1, "maram"] });
    expect(p.ageMode).toBe(DEFAULT_PROFILE.ageMode);
    expect(p.theme).toBe(DEFAULT_PROFILE.theme);
    expect(p.fontSize).toBe("normal");
    expect(p.savedWords).toEqual(["maram"]);
  });
  it("keeps a known layout and falls back to classic for unknown ones", () => {
    expect(parseProfile({ layout: "focus" }).layout).toBe("focus");
    expect(parseProfile({ layout: "grid-of-doom" }).layout).toBe("classic");
    expect(parseProfile({}).layout).toBe("classic");
  });
  it("survives corrupt JSON", () => {
    expect(parseProfileJson("{not json")).toEqual(DEFAULT_PROFILE);
    expect(parseProfileJson(null)).toEqual(DEFAULT_PROFILE);
  });
  it("accepts the persona themes and rejects unknown ones", () => {
    expect(parseProfile({ theme: "scholar" }).theme).toBe("scholar");
    expect(parseProfile({ theme: "neon" }).theme).toBe(DEFAULT_PROFILE.theme);
  });
  it("resolves system theme from preference", () => {
    expect(resolveTheme("system", true)).toBe("royal-night");
    expect(resolveTheme("system", false)).toBe("palm-leaf");
    expect(resolveTheme("high-contrast", false)).toBe("high-contrast");
  });
});

describe("letter review state", () => {
  it("keeps valid cards and drops malformed ones", () => {
    const p = parseProfile({
      review: {
        ka: { ef: 2.1, interval: 6, reps: 2, due: 5 },
        old: { box: 2, due: 7 },
        bad: { box: 9, due: 1 },
        worse: "x",
      },
    });
    expect(Object.keys(p.review).sort()).toEqual(["ka", "old"]);
    expect(p.review.ka).toEqual({ ef: 2.1, interval: 6, reps: 2, due: 5 });
    expect(p.review.old.reps).toBe(2);
  });
});

describe("audio source", () => {
  it("defaults to the device voice and accepts recorded", () => {
    expect(parseProfile({}).audioSource).toBe("default");
    expect(parseProfile({ audioSource: "recorded" }).audioSource).toBe("recorded");
    expect(parseProfile({ audioSource: "robot" }).audioSource).toBe("default");
  });
});

describe("xp", () => {
  it("keeps a non-negative whole number and defaults to 0", () => {
    expect(parseProfile({ xp: 42.9 }).xp).toBe(42);
    expect(parseProfile({ xp: -5 }).xp).toBe(0);
    expect(parseProfile({ xp: "lots" }).xp).toBe(0);
  });
});

describe("font size", () => {
  it("keeps the three steps and migrates the old boolean", () => {
    expect(parseProfile({ fontSize: "xlarge" }).fontSize).toBe("xlarge");
    expect(parseProfile({ fontSize: "huge" }).fontSize).toBe("normal");
    expect(parseProfile({ largeText: true }).fontSize).toBe("large");
  });
});
