import { describe, expect, it } from "vitest";
import { DEMO_WORDS } from "./seed";
import { searchWords } from "./search";

const ids = (r: { id: string }[]) => r.map((x) => x.id);

describe("searchWords", () => {
  it("matches Tamil script", () => {
    expect(ids(searchWords(DEMO_WORDS, { query: "மரம்", mode: "tamil" }))).toEqual(["maram"]);
  });
  it("matches meaning", () => {
    expect(ids(searchWords(DEMO_WORDS, { query: "lotus", mode: "meaning" }))).toEqual(["tamarai"]);
  });
  it("any mode checks Tamil and meaning", () => {
    expect(ids(searchWords(DEMO_WORDS, { query: "school", mode: "any" }))).toEqual(["palli"]);
    expect(ids(searchWords(DEMO_WORDS, { query: "மரம்", mode: "any" }))).toEqual(["maram"]);
  });
  it("applies category filter and returns all when query empty", () => {
    const numbers = DEMO_WORDS.filter((w) => w.category === "Numbers").length;
    expect(searchWords(DEMO_WORDS, { query: "", mode: "any", category: "Numbers" })).toHaveLength(numbers);
    expect(searchWords(DEMO_WORDS, { query: "", mode: "any", category: "All" })).toHaveLength(DEMO_WORDS.length);
  });
});
