import { describe, expect, it } from "vitest";
import { buildJourney } from "./journey";
import { ALPHABET } from "./tamil/alphabet";

const allStarted = (kinds: string[]) =>
  Object.fromEntries(ALPHABET.filter((l) => kinds.includes(l.kind)).map((l) => [l.id, { ef: 2.5, interval: 1, reps: 1, due: 0 }]));

describe("journey map states", () => {
  it("starts with the first stage active and the rest locked", () => {
    const j = buildJourney({});
    expect(j.map((n) => n.state)).toEqual(["active", "locked", "locked", "locked", "locked", "later"]);
  });
  it("completes a stage when every item in it is started, then activates the next", () => {
    const j = buildJourney(allStarted(["uyir"]));
    expect(j[0].state).toBe("completed");
    expect(j[1].state).toBe("active");
    expect(j[2].state).toBe("locked");
  });
  it("keeps untracked stages as later and never blocks on them", () => {
    const j = buildJourney({});
    expect(j.find((n) => n.id === "speak")?.state).toBe("later");
  });
  it("reports progress counts", () => {
    const j = buildJourney(allStarted(["uyir"]));
    expect(j[0]).toMatchObject({ done: 12, total: 12 });
    expect(j[2]).toMatchObject({ done: 0, total: 216 });
  });
});
