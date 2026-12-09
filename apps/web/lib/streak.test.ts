import { describe, expect, it } from "vitest";
import { addActiveDay, currentStreak } from "./streak";
import { exportBackup, importBackup } from "./backup";
import { DEFAULT_PROFILE } from "./profile";

describe("streak", () => {
  it("is 0 with no activity", () => {
    expect(currentStreak([], "2026-12-10")).toBe(0);
  });
  it("counts today and yesterday", () => {
    expect(currentStreak(["2026-12-09", "2026-12-10"], "2026-12-10")).toBe(2);
  });
  it("still counts through yesterday when today has no activity yet", () => {
    expect(currentStreak(["2026-12-08", "2026-12-09"], "2026-12-10")).toBe(2);
  });
  it("breaks on a gap", () => {
    expect(currentStreak(["2026-12-07", "2026-12-10"], "2026-12-10")).toBe(1);
  });
  it("crosses month boundaries", () => {
    expect(currentStreak(["2026-11-30", "2026-12-01"], "2026-12-01")).toBe(2);
  });
  it("addActiveDay de-duplicates", () => {
    expect(addActiveDay(["2026-12-10"], "2026-12-10")).toEqual(["2026-12-10"]);
  });
});

describe("backup", () => {
  it("round-trips a profile", () => {
    const p = { ...DEFAULT_PROFILE, onboarded: true, savedWords: ["maram"], activeDays: ["2026-12-10"] };
    const r = importBackup(exportBackup(p, new Date("2026-12-10T00:00:00Z")));
    expect(r).toEqual({ ok: true, profile: p });
  });
  it("rejects non-JSON, wrong format and wrong version", () => {
    expect(importBackup("{nope").ok).toBe(false);
    expect(importBackup(JSON.stringify({ format: "other", version: 1, profile: {} })).ok).toBe(false);
    expect(importBackup(JSON.stringify({ format: "tamizh-progress", version: 2, profile: {} })).ok).toBe(false);
  });
  it("rejects a backup without profile data", () => {
    expect(importBackup(JSON.stringify({ format: "tamizh-progress", version: 1 })).ok).toBe(false);
  });
});
