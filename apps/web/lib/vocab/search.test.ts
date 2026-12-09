import { describe, expect, it } from "vitest";
import { DEMO_WORDS } from "./seed";
import { searchWords } from "./search";

const ids = (r: { id: string }[]) => r.map((x) => x.id);

describe("searchWords", () => {
  it("matches Tamil script", () => {
    expect(ids(searchWords(DEMO_WORDS, { query: "மரம்", mode: "tamil" }))).toEqual(["maram"]);
  });
  it("matches transliteration with or without diacritics", () => {
    expect(ids(searchWords(DEMO_WORDS, { query: "tamarai", mode: "transliteration" }))).toEqual(["tamarai"]);
    expect(ids(searchWords(DEMO_WORDS, { query: "TĀMARAI", mode: "transliteration" }))).toEqual(["tamarai"]);
  });
  it("matches meaning", () => {
    expect(ids(searchWords(DEMO_WORDS, { query: "lotus", mode: "meaning" }))).toEqual(["tamarai"]);
  });
  it("any mode checks all fields", () => {
    expect(ids(searchWords(DEMO_WORDS, { query: "school", mode: "any" })).sort()).toEqual(["palli"]);
  });
  it("applies category filter and returns all when query empty", () => {
    expect(searchWords(DEMO_WORDS, { query: "", mode: "any", category: "Numbers" })).toHaveLength(2);
    expect(searchWords(DEMO_WORDS, { query: "", mode: "any", category: "All" })).toHaveLength(DEMO_WORDS.length);
  });
});
