import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { contrastRatio, readThemes } from "./contrast";

const css = readFileSync(path.join(__dirname, "../../app/globals.css"), "utf8");
const themes = readThemes(css);

// Text needs 4.5:1 (WCAG AA). Pairs are [foreground, background, label].
const TEXT_PAIRS: [string, string, string][] = [
  ["text", "bg", "text on page"],
  ["text", "surface", "text on surface"],
  ["text", "card", "text on card"],
  ["muted", "bg", "muted on page"],
  ["muted", "card", "muted on card"],
  ["on-accent", "accent", "label on primary button"],
  ["accent-text", "surface", "accent text on surface"],
  ["accent-text", "surface-2", "accent text on selected surface"],
  ["glyph", "bg", "Tamil letters on page"],
  ["success-text", "surface", "success text"],
  ["warn-text", "surface", "warning text"],
];

describe("theme tokens are defined", () => {
  for (const name of ["royal-night", "palm-leaf", "temple-sunrise", "high-contrast", "explorer", "scholar", "architect"]) {
    it(`${name} defines every token used in the contrast checks`, () => {
      const t = themes[name];
      expect(t, `no block for ${name}`).toBeDefined();
      for (const key of ["text", "bg", "surface", "card", "muted", "accent", "on-accent", "accent-text", "surface-2", "glyph", "success-text", "warn-text"]) {
        expect(t[key], `${name} is missing --${key}`).toMatch(/^#[0-9a-fA-F]{6}$/);
      }
    });
  }
});

describe("text contrast is at least 4.5:1 in every theme", () => {
  for (const name of Object.keys(themes)) {
    for (const [fg, bg, label] of TEXT_PAIRS) {
      it(`${name}: ${label}`, () => {
        const t = themes[name];
        if (!t[fg] || !t[bg]) return; // covered by the "defined" test above
        const r = contrastRatio(t[fg], t[bg]);
        expect(r, `${name} ${label}: ${t[fg]} on ${t[bg]} = ${r.toFixed(2)}`).toBeGreaterThanOrEqual(4.5);
      });
    }
  }
});
