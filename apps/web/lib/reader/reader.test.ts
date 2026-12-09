import { describe, expect, it } from "vitest";
import { tokenize } from "./tokenize";
import { lookupWord } from "./lookup";
import { DEMO_WORDS } from "@/lib/vocab/seed";

describe("tokenize", () => {
  it("splits on spaces and drops surrounding punctuation", () => {
    const t = tokenize("வணக்கம், நண்பன்!  நன்றி.");
    expect(t.map((x) => x.text)).toEqual(["வணக்கம்", "நண்பன்", "நன்றி"]);
    expect(t[0].raw).toBe("வணக்கம்,");
  });
  it("handles empty input", () => {
    expect(tokenize("   ")).toEqual([]);
  });
});

describe("lookupWord", () => {
  it("finds an entry by headword and returns null when there is none", () => {
    expect(lookupWord(DEMO_WORDS, "நன்றி")?.id).toBe("nandri");
    expect(lookupWord(DEMO_WORDS, "இல்லை")).toBeNull();
  });
});
