import { describe, expect, it } from "vitest";
import { ALPHABET, CONSONANT_GROUPS, VOWEL_SIGNS } from "./alphabet";
import { splitSyllables } from "./syllables";

const count = (kind: string) => ALPHABET.filter((l) => l.kind === kind).length;
const uyirmeiRow = (vowelRoman: string) =>
  ALPHABET.filter((l) => l.kind === "uyirmei" && l.id.endsWith(`:${vowelRoman}`)).map((l) => l.glyph);

describe("247-letter chart", () => {
  it("has the conventional counts: 12 + 18 + 216 + 1", () => {
    expect(count("uyir")).toBe(12);
    expect(count("mei")).toBe(18);
    expect(count("uyirmei")).toBe(216);
    expect(count("aytham")).toBe(1);
    expect(ALPHABET.length).toBe(247);
  });

  it("has unique glyphs and ids", () => {
    expect(new Set(ALPHABET.map((l) => l.glyph)).size).toBe(247);
    expect(new Set(ALPHABET.map((l) => l.id)).size).toBe(247);
  });

  it("stores every glyph in NFC", () => {
    for (const l of ALPHABET) expect(l.glyph.normalize("NFC")).toBe(l.glyph);
  });

  it("starts with அ and builds க + ஆ as கா", () => {
    expect(ALPHABET[0].glyph).toBe("அ");
    expect(ALPHABET.find((l) => l.id === "uyirmei:k:ā")?.glyph).toBe("கா");
  });
});

describe("matches the reference chart", () => {
  it("vowels: 5 short, 5 long, and the 2 diphthongs ஐ ஔ", () => {
    const uyir = ALPHABET.filter((l) => l.kind === "uyir");
    expect(uyir.filter((l) => l.length === "short").map((l) => l.glyph)).toEqual(["அ", "இ", "உ", "எ", "ஒ"]);
    expect(uyir.filter((l) => l.length === "long").map((l) => l.glyph)).toEqual(["ஆ", "ஈ", "ஊ", "ஏ", "ஓ"]);
    expect(uyir.filter((l) => l.length === "diphthong").map((l) => l.glyph)).toEqual(["ஐ", "ஔ"]);
  });

  it("mei: three groups of six, in the reference order", () => {
    expect(CONSONANT_GROUPS).toEqual(["வல்லினம்", "மெல்லினம்", "இடையினம்"]);
    for (const g of CONSONANT_GROUPS) {
      expect(ALPHABET.filter((l) => l.kind === "mei" && l.group === g)).toHaveLength(6);
    }
    expect(ALPHABET.filter((l) => l.kind === "mei" && l.group === "வல்லினம்").map((l) => l.base ?? l.glyph.replace("்", ""))).toEqual(["க", "ச", "ட", "த", "ப", "ற"]);
  });

  it("uyirmei rows match the reference table exactly", () => {
    expect(uyirmeiRow("a")).toEqual(["க", "ங", "ச", "ஞ", "ட", "ண", "த", "ந", "ப", "ம", "ய", "ர", "ல", "வ", "ழ", "ள", "ற", "ன"]);
    expect(uyirmeiRow("ā")).toEqual(["கா", "ஙா", "சா", "ஞா", "டா", "ணா", "தா", "நா", "பா", "மா", "யா", "ரா", "லா", "வா", "ழா", "ளா", "றா", "னா"]);
    expect(uyirmeiRow("ai")).toEqual(["கை", "ஙை", "சை", "ஞை", "டை", "ணை", "தை", "நை", "பை", "மை", "யை", "ரை", "லை", "வை", "ழை", "ளை", "றை", "னை"]);
    expect(uyirmeiRow("o")).toEqual(["கொ", "ஙொ", "சொ", "ஞொ", "டொ", "ணொ", "தொ", "நொ", "பொ", "மொ", "யொ", "ரொ", "லொ", "வொ", "ழொ", "ளொ", "றொ", "னொ"]);
    expect(uyirmeiRow("ō")).toEqual(["கோ", "ஙோ", "சோ", "ஞோ", "டோ", "ணோ", "தோ", "நோ", "போ", "மோ", "யோ", "ரோ", "லோ", "வோ", "ழோ", "ளோ", "றோ", "னோ"]);
    expect(uyirmeiRow("au")).toEqual(["கௌ", "ஙௌ", "சௌ", "ஞௌ", "டௌ", "ணௌ", "தௌ", "நௌ", "பௌ", "மௌ", "யௌ", "ரௌ", "லௌ", "வௌ", "ழௌ", "ளௌ", "றௌ", "னௌ"]);
  });

  it("vowel signs are placed as the reference describes", () => {
    expect(VOWEL_SIGNS.map((s) => s.sign)).toEqual(["", "ா", "ி", "ீ", "ு", "ூ", "ெ", "ே", "ை", "ொ", "ோ", "ௌ"]);
  });

  it("every uyirmei glyph is its base consonant plus its vowel sign", () => {
    for (const l of ALPHABET.filter((x) => x.kind === "uyirmei")) {
      expect(l.base! + l.sign!).toBe(l.glyph);
    }
  });
});

describe("syllables from code points", () => {
  it("splits common words", () => {
    expect(splitSyllables("தாமரை")).toEqual(["தா", "ம", "ரை"]);
    expect(splitSyllables("அம்மா")).toEqual(["அம்", "மா"]);
    expect(splitSyllables("பள்ளி")).toEqual(["பள்", "ளி"]);
    expect(splitSyllables("வணக்கம்")).toEqual(["வ", "ணக்", "கம்"]);
    expect(splitSyllables("தண்ணீர்")).toEqual(["தண்", "ணீர்"]);
    expect(splitSyllables("வீடு")).toEqual(["வீ", "டு"]);
  });
  it("gives one syllable per vowel sound", () => {
    expect(splitSyllables("புத்தகம்")).toHaveLength(3); // பு · த · கம் (three vowel sounds)
    expect(splitSyllables("இரண்டு")).toHaveLength(3);
  });
});
