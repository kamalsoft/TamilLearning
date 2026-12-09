import { describe, expect, it } from "vitest";
import { ALPHABET } from "./alphabet";

const count = (kind: string) => ALPHABET.filter((l) => l.kind === kind).length;

describe("247-letter chart", () => {
  it("has the conventional counts", () => {
    expect(count("uyir")).toBe(12);
    expect(count("mei")).toBe(18);
    expect(count("aytham")).toBe(1);
    expect(count("uyirmei")).toBe(216);
    expect(ALPHABET.length).toBe(247);
  });

  it("has unique glyphs and ids", () => {
    expect(new Set(ALPHABET.map((l) => l.glyph)).size).toBe(247);
    expect(new Set(ALPHABET.map((l) => l.id)).size).toBe(247);
  });

  it("stores every glyph in NFC", () => {
    for (const l of ALPHABET) expect(l.glyph.normalize("NFC")).toBe(l.glyph);
  });

  it("builds mei with pulli and aytham as U+0B83", () => {
    const mei = ALPHABET.filter((l) => l.kind === "mei");
    for (const l of mei) expect(l.glyph.endsWith("்")).toBe(true);
    expect(ALPHABET.find((l) => l.kind === "aytham")?.glyph).toBe("ஃ");
  });

  it("starts with அ and builds ka as க + no sign", () => {
    expect(ALPHABET[0].glyph).toBe("அ");
    expect(ALPHABET.find((l) => l.id === "uyirmei:k:a")?.glyph).toBe("க");
    expect(ALPHABET.find((l) => l.id === "uyirmei:k:ā")?.glyph).toBe("கா");
  });
});

describe("uyirmei breakdown", () => {
  it("every uyirmei glyph is its base consonant plus its vowel sign", () => {
    for (const l of ALPHABET.filter((x) => x.kind === "uyirmei")) {
      expect(l.base! + l.sign!).toBe(l.glyph);
    }
  });
  it("அ-series letters have no vowel sign", () => {
    expect(ALPHABET.find((l) => l.id === "uyirmei:k:a")?.sign).toBe("");
  });
});
