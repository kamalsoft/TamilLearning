import { describe, expect, it } from "vitest";
import wordsFile from "@/content/words.json";
import lessonGreetings from "@/content/lessons/greetings-1.json";
import { validateLesson, validatePassages, validateWords } from "./validate";

const valid = wordsFile as unknown;
const clone = () => JSON.parse(JSON.stringify(valid));
const ids = new Set((wordsFile as { words: { id: string }[] }).words.map((w) => w.id));

describe("content files", () => {
  it("words.json is valid", () => {
    expect(validateWords(valid)).toEqual([]);
  });
  it("lesson files reference real words", () => {
    expect(validateLesson(lessonGreetings, ids)).toEqual([]);
  });
});

describe("validateWords catches mistakes", () => {
  it("rejects duplicate ids", () => {
    const f = clone();
    f.words[1].id = f.words[0].id;
    expect(validateWords(f).some((e) => e.includes("duplicate id"))).toBe(true);
  });
  it("rejects non-Tamil headwords", () => {
    const f = clone();
    f.words[0].tamil = "tamarai";
    expect(validateWords(f).some((e) => e.includes("Tamil script only"))).toBe(true);
  });
  it("rejects demo content marked reviewed", () => {
    const f = clone();
    f.words[0].reviewStatus = "reviewed";
    expect(validateWords(f).some((e) => e.includes("demo content cannot be marked reviewed"))).toBe(true);
  });
  it("rejects missing source and bad level", () => {
    const f = clone();
    f.words[0].source = "";
    f.words[0].level = "expert";
    const errs = validateWords(f);
    expect(errs.some((e) => e.includes("source is required"))).toBe(true);
    expect(errs.some((e) => e.includes("level must be"))).toBe(true);
  });
  it("rejects wrong schema version", () => {
    expect(validateWords({ schemaVersion: 99, words: [] })[0]).toContain("expected");
  });
});

describe("validateLesson catches mistakes", () => {
  it("rejects unknown word references", () => {
    const errs = validateLesson({ ...lessonGreetings, wordIds: ["nope"] }, ids);
    expect(errs.some((e) => e.includes('unknown word "nope"'))).toBe(true);
  });
});

import passagesFile from "@/content/passages.json";

describe("passages", () => {
  it("passages.json is valid (currently empty until reviewed text exists)", () => {
    expect(validatePassages(passagesFile)).toEqual([]);
  });
  it("rejects Latin text in a passage", () => {
    const f = { schemaVersion: 1, passages: [{ id: "x", title: "t", level: "beginner", topic: "Greetings", tamil: "hello", translation: "hi", source: "s", license: "l", demo: true, reviewStatus: "unreviewed" }] };
    expect(validatePassages(f).some((e: string) => e.includes("Tamil script"))).toBe(true);
  });
});

import sentencesFile from "@/content/sentences.json";
import { validateSentences } from "./validate";

describe("sentences", () => {
  it("sentences.json is valid (empty until reviewed)", () => {
    expect(validateSentences(sentencesFile)).toEqual([]);
  });
  it("requires a known pattern tag and Tamil tiles", () => {
    const f = { schemaVersion: 1, sentences: [{ id: "s1", tiles: ["hello"], translation: "x", pattern: "other", demo: true, reviewStatus: "unreviewed" }] };
    const errs = validateSentences(f);
    expect(errs.some((e: string) => e.includes("pattern"))).toBe(true);
    expect(errs.some((e: string) => e.includes("tiles"))).toBe(true);
  });
});

import pairsFile from "@/content/minimal-pairs.json";
import { validatePairs } from "./validate";

describe("minimal pairs file", () => {
  it("minimal-pairs.json is valid (empty until reviewed)", () => {
    expect(validatePairs(pairsFile)).toEqual([]);
  });
  it("rejects identical sides and missing contrast", () => {
    const side = { tamil: "கல்", gloss: "stone" };
    const errs = validatePairs({ schemaVersion: 1, pairs: [{ id: "p", contrast: "", a: side, b: side, source: "s", license: "l", demo: true, reviewStatus: "unreviewed" }] });
    expect(errs.some((e: string) => e.includes("identical"))).toBe(true);
    expect(errs.some((e: string) => e.includes("contrast"))).toBe(true);
  });
});
