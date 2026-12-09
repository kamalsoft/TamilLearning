// Content schema v1. Validation runs in tests (`npm run validate:content`) and in CI.
// Adding a field: bump SCHEMA_VERSION, update the validators and the tests together.

export const SCHEMA_VERSION = 1;
export const LEVELS = ["beginner", "intermediate", "advanced"] as const;
export const REVIEW_STATUSES = ["unreviewed", "reviewed"] as const;
export const PARTS_OF_SPEECH = ["noun", "verb", "adjective", "pronoun", "numeral", "expression"] as const;
export const TOPICS = ["Nature", "Family", "Food", "Daily Life", "Numbers", "School", "Greetings"] as const;

export type Level = (typeof LEVELS)[number];
export type ReviewStatus = (typeof REVIEW_STATUSES)[number];
export type PartOfSpeech = (typeof PARTS_OF_SPEECH)[number];
export type Topic = (typeof TOPICS)[number];

export interface WordRecord {
  id: string;
  tamil: string; // NFC
  translit: string; // draft romanization; not displayed (see CLAUDE_TAMIZH.md §5.4)
  meaning: string;
  category: Topic;
  level: Level;
  partOfSpeech: PartOfSpeech;
  source: string;
  license: string;
  demo: boolean;
  reviewStatus: ReviewStatus;
}

export interface LessonRecord {
  id: string;
  title: string;
  level: Level;
  topic: Topic;
  wordIds: string[];
  source: string;
  license: string;
  demo: boolean;
  reviewStatus: ReviewStatus;
}

export interface PassageRecord {
  id: string;
  title: string;
  level: Level;
  topic: Topic;
  tamil: string; // NFC
  translation: string; // English
  source: string;
  license: string;
  demo: boolean;
  reviewStatus: ReviewStatus;
}

export interface PassagesFile {
  schemaVersion: number;
  passages: PassageRecord[];
}

export interface WordsFile {
  schemaVersion: number;
  words: WordRecord[];
}

export interface LessonFile extends LessonRecord {
  schemaVersion: number;
}
