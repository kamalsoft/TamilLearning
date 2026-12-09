import type { ReviewState, Card } from "./practice/leitner";
import { MAX_BOX } from "./practice/leitner";
// Pure profile model. Persistence is a per-viewer convenience only (localStorage), not synced state.
export type AgeMode = "little" | "kids" | "teens" | "adults" | "family";
export type Proficiency = "new" | "beginner" | "intermediate" | "advanced" | "expert";
export type ThemeChoice = "system" | "royal-night" | "palm-leaf" | "temple-sunrise" | "high-contrast";
export type Goal = "read" | "speak" | "write" | "heritage" | "travel" | "school" | "literature" | "explore";

export type UiLanguage = "en";
// Only English has translations so far; other entries are added here when they exist.
export const UI_LANGUAGES: { code: UiLanguage; label: string }[] = [{ code: "en", label: "English" }];

export interface Profile {
  language: UiLanguage;
  ageMode: AgeMode;
  proficiency: Proficiency;
  goal: Goal;
  theme: ThemeChoice;
  largeText: boolean;
  onboarded: boolean;
  savedWords: string[];
  review: ReviewState;
  activeDays: string[]; // local YYYY-MM-DD days with at least one answered item
}

export const DEFAULT_PROFILE: Profile = {
  language: "en",
  ageMode: "adults",
  proficiency: "new",
  goal: "explore",
  theme: "system",
  largeText: false,
  onboarded: false,
  savedWords: [],
  review: {},
  activeDays: [],
};

const DAY_KEY = /^\d{4}-\d{2}-\d{2}$/;
function parseDays(v: unknown): string[] {
  if (!Array.isArray(v)) return [];
  return [...new Set(v.filter((d): d is string => typeof d === "string" && DAY_KEY.test(d)))].sort();
}

function parseReview(v: unknown): ReviewState {
  const out: ReviewState = {};
  if (!v || typeof v !== "object") return out;
  for (const [id, c] of Object.entries(v as Record<string, unknown>)) {
    const card = c as Partial<Card> | null;
    if (card && Number.isInteger(card.box) && card.box! >= 1 && card.box! <= MAX_BOX && typeof card.due === "number") {
      out[id] = { box: card.box!, due: card.due };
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
    theme: pick(o.theme, ["system", "royal-night", "palm-leaf", "temple-sunrise", "high-contrast"] as const, DEFAULT_PROFILE.theme),
    largeText: o.largeText === true,
    onboarded: o.onboarded === true,
    savedWords: Array.isArray(o.savedWords) ? o.savedWords.filter((x): x is string => typeof x === "string") : [],
    review: parseReview(o.review),
    activeDays: parseDays(o.activeDays),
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
