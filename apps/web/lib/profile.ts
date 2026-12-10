import type { ReviewState } from "./srs/sm2";
import { START_EF } from "./srs/sm2";
// Pure profile model. Persistence is a per-viewer convenience only (localStorage), not synced state.
export type AgeMode = "little" | "kids" | "teens" | "adults" | "family";
export type Proficiency = "new" | "beginner" | "intermediate" | "advanced" | "expert";
export const FONT_SIZES = ["normal", "large", "xlarge"] as const;
export type FontSize = (typeof FONT_SIZES)[number];
export type ThemeChoice = "sky" | "system" | "royal-night" | "palm-leaf" | "temple-sunrise" | "high-contrast" | "explorer" | "scholar" | "architect";
// Persona themes (docs/ui_overhaul_spec.md). Classic palettes stay available.
export const PERSONA_THEMES = ["explorer", "scholar", "architect"] as const;
export type Goal = "read" | "speak" | "write" | "heritage" | "travel" | "school" | "literature" | "explore";
// Page layouts, chosen in Settings. CSS in globals.css reads html[data-layout] and reshapes every page.
export const LAYOUTS = ["classic", "focus", "compact"] as const;
export type Layout = (typeof LAYOUTS)[number];

export type UiLanguage = "en";
// Only English has translations so far; other entries are added here when they exist.
export const UI_LANGUAGES: { code: UiLanguage; label: string }[] = [{ code: "en", label: "English" }];

export interface Profile {
  language: UiLanguage;
  ageMode: AgeMode;
  proficiency: Proficiency;
  goal: Goal;
  theme: ThemeChoice;
  layout: Layout;
  fontSize: FontSize;
  onboarded: boolean;
  savedWords: string[];
  review: ReviewState;
  activeDays: string[]; // local YYYY-MM-DD days with at least one answered item
  xp: number; // experience points earned from answers (see lib/rank.ts)
  audioSource: "default" | "recorded"; // which voice listen buttons play
  chartPattern: "vertical" | "horizontal" | "diagonal"; // sweep on the combined chart
  chartSpeed: 200 | 400 | 600; // milliseconds per step
  chartSpeak: boolean; // speak each letter as the sweep passes
  chartMode: "auto" | "manual"; // auto: the sweep plays when the chart opens; manual: letters animate on tap
}

export const DEFAULT_PROFILE: Profile = {
  language: "en",
  ageMode: "adults",
  proficiency: "new",
  goal: "explore",
  theme: "sky", // default for learners: sky blue with gray text; other themes stay in Settings
  layout: "classic",
  fontSize: "normal",
  onboarded: false,
  savedWords: [],
  review: {},
  activeDays: [],
  xp: 0,
  audioSource: "default",
  chartPattern: "vertical",
  chartSpeed: 400,
  chartSpeak: false,
  chartMode: "manual",
};

const DAY_KEY = /^\d{4}-\d{2}-\d{2}$/;
function parseDays(v: unknown): string[] {
  if (!Array.isArray(v)) return [];
  return [...new Set(v.filter((d): d is string => typeof d === "string" && DAY_KEY.test(d)))].sort();
}

// Stored cards. Older saves used Leitner boxes ({ box, due }); those convert to SM-2 cards.
function parseReview(v: unknown): ReviewState {
  const out: ReviewState = {};
  if (!v || typeof v !== "object") return out;
  for (const [id, raw] of Object.entries(v as Record<string, unknown>)) {
    const c = raw as Record<string, unknown> | null;
    if (!c || typeof c.due !== "number") continue;
    if (typeof c.ef === "number" && typeof c.interval === "number" && typeof c.reps === "number") {
      out[id] = { ef: c.ef, interval: c.interval, reps: c.reps, due: c.due };
    } else if (Number.isInteger(c.box) && (c.box as number) >= 1 && (c.box as number) <= 5) {
      out[id] = { ef: START_EF, interval: 1, reps: c.box as number, due: c.due };
    }
  }
  return out;
}

export const STORAGE_KEY = "tamizh.profile.v1";

const pick = <T extends string>(v: unknown, allowed: readonly T[], fallback: T): T =>
  typeof v === "string" && (allowed as readonly string[]).includes(v) ? (v as T) : fallback;

export function parseProfile(raw: unknown): Profile {
  const o = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    language: pick(o.language, ["en"] as const, DEFAULT_PROFILE.language),
    ageMode: pick(o.ageMode, ["little", "kids", "teens", "adults", "family"] as const, DEFAULT_PROFILE.ageMode),
    proficiency: pick(o.proficiency, ["new", "beginner", "intermediate", "advanced", "expert"] as const, DEFAULT_PROFILE.proficiency),
    goal: pick(o.goal, ["read", "speak", "write", "heritage", "travel", "school", "literature", "explore"] as const, DEFAULT_PROFILE.goal),
    theme: pick(o.theme, ["sky", "system", "royal-night", "palm-leaf", "temple-sunrise", "high-contrast", "explorer", "scholar", "architect"] as const, DEFAULT_PROFILE.theme),
    layout: pick(o.layout, LAYOUTS, DEFAULT_PROFILE.layout),
    // Older saves had a boolean "largeText"; true maps to the "large" step.
    fontSize: pick(o.fontSize, FONT_SIZES, o.largeText === true ? "large" : DEFAULT_PROFILE.fontSize),
    onboarded: o.onboarded === true,
    savedWords: Array.isArray(o.savedWords) ? o.savedWords.filter((x): x is string => typeof x === "string") : [],
    review: parseReview(o.review),
    activeDays: parseDays(o.activeDays),
    audioSource: pick(o.audioSource, ["default", "recorded"] as const, DEFAULT_PROFILE.audioSource),
    chartPattern: pick(o.chartPattern, ["vertical", "horizontal", "diagonal"] as const, DEFAULT_PROFILE.chartPattern),
    chartSpeed: o.chartSpeed === 200 || o.chartSpeed === 400 || o.chartSpeed === 600 ? o.chartSpeed : DEFAULT_PROFILE.chartSpeed,
    chartSpeak: o.chartSpeak === true,
    chartMode: pick(o.chartMode, ["auto", "manual"] as const, DEFAULT_PROFILE.chartMode),
    xp: typeof o.xp === "number" && Number.isFinite(o.xp) && o.xp >= 0 ? Math.floor(o.xp) : 0,
  };
}

export function parseProfileJson(raw: string | null): Profile {
  if (!raw) return DEFAULT_PROFILE;
  try {
    return parseProfile(JSON.parse(raw));
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function resolveTheme(choice: ThemeChoice, prefersDark: boolean): Exclude<ThemeChoice, "system"> {
  if (choice !== "system") return choice;
  return prefersDark ? "royal-night" : "palm-leaf";
}
