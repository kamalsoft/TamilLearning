import {
  LEVELS, PARTS_OF_SPEECH, REVIEW_STATUSES, SCHEMA_VERSION, TOPICS,
  type LessonFile, type WordsFile,
} from "./schema";

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const isStr = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const TAMIL_ONLY = /^[஀-௿ ]+$/;
const TAMIL_SENTENCE = /^[஀-௿ \s.,;:!?()\-।]+$/;

// Returns a list of human-readable errors. An empty list means valid.
function checkCommon(o: Obj, where: string, errs: string[]) {
  if (!isStr(o.id) || !ID.test(o.id)) errs.push(`${where}: id must be lowercase-kebab (got ${JSON.stringify(o.id)})`);
  if (!LEVELS.includes(o.level as never)) errs.push(`${where}: level must be one of ${LEVELS.join(", ")}`);
  if (!TOPICS.includes(o.category as never) && !TOPICS.includes(o.topic as never)) errs.push(`${where}: unknown topic`);
  if (!isStr(o.source)) errs.push(`${where}: source is required`);
  if (!isStr(o.license)) errs.push(`${where}: license is required`);
  if (typeof o.demo !== "boolean") errs.push(`${where}: demo must be true or false`);
  if (!REVIEW_STATUSES.includes(o.reviewStatus as never)) errs.push(`${where}: reviewStatus must be unreviewed or reviewed`);
  if (o.demo === true && o.reviewStatus === "reviewed") errs.push(`${where}: demo content cannot be marked reviewed`);
}

export function validateWords(file: unknown): string[] {
  const errs: string[] = [];
  if (!isObj(file) || file.schemaVersion !== SCHEMA_VERSION || !Array.isArray(file.words)) {
    return [`words file: expected { schemaVersion: ${SCHEMA_VERSION}, words: [...] }`];
  }
  const seen = new Set<string>();
  file.words.forEach((raw, i) => {
    const w = raw as Obj;
    const where = `words[${i}] ${isObj(w) ? String(w.id) : ""}`.trim();
    if (!isObj(w)) return void errs.push(`words[${i}]: must be an object`);
    checkCommon(w, where, errs);
    if (!isStr(w.tamil) || !TAMIL_ONLY.test(w.tamil)) errs.push(`${where}: tamil must be Tamil script only`);
    else if (w.tamil !== w.tamil.normalize("NFC")) errs.push(`${where}: tamil must be NFC`);
    if (!isStr(w.meaning)) errs.push(`${where}: meaning is required`);
    if (typeof w.translit !== "string") errs.push(`${where}: translit must be a string (may be empty)`);
    if (!PARTS_OF_SPEECH.includes(w.partOfSpeech as never)) errs.push(`${where}: partOfSpeech invalid`);
    if (isStr(w.id)) {
      if (seen.has(w.id)) errs.push(`${where}: duplicate id`);
      seen.add(w.id);
    }
  });
  return errs;
}

export function validateLesson(file: unknown, wordIds: Set<string>): string[] {
  const errs: string[] = [];
  if (!isObj(file) || file.schemaVersion !== SCHEMA_VERSION) return [`lesson: expected schemaVersion ${SCHEMA_VERSION}`];
  const where = `lesson ${String(file.id)}`;
  checkCommon(file, where, errs);
  if (!isStr(file.title)) errs.push(`${where}: title is required`);
  if (!Array.isArray(file.wordIds) || file.wordIds.length === 0) errs.push(`${where}: wordIds must be a non-empty list`);
  else file.wordIds.forEach((id) => { if (!wordIds.has(String(id))) errs.push(`${where}: unknown word "${String(id)}"`); });
  return errs;
}

export function validatePassages(file: unknown): string[] {
  const errs: string[] = [];
  if (!isObj(file) || file.schemaVersion !== SCHEMA_VERSION || !Array.isArray(file.passages)) {
    return [`passages file: expected { schemaVersion: ${SCHEMA_VERSION}, passages: [...] }`];
  }
  const seen = new Set<string>();
  file.passages.forEach((raw, i) => {
    if (!isObj(raw)) return void errs.push(`passages[${i}]: must be an object`);
    const where = `passage ${String(raw.id)}`;
    checkCommon(raw, where, errs);
    if (!isStr(raw.title)) errs.push(`${where}: title is required`);
    if (!isStr(raw.tamil) || !TAMIL_SENTENCE.test(raw.tamil)) errs.push(`${where}: tamil must be Tamil script with spaces and punctuation`);
    else if (raw.tamil !== raw.tamil.normalize("NFC")) errs.push(`${where}: tamil must be NFC`);
    if (!isStr(raw.translation)) errs.push(`${where}: translation is required`);
    if (isStr(raw.id)) {
      if (seen.has(raw.id)) errs.push(`${where}: duplicate id`);
      seen.add(raw.id);
    }
  });
  return errs;
}

export const SENTENCE_PATTERNS = ["pronoun", "postposition", "tense", "negation", "polite"] as const;

export function validateSentences(file: unknown): string[] {
  const errs: string[] = [];
  if (!isObj(file) || file.schemaVersion !== SCHEMA_VERSION || !Array.isArray(file.sentences)) {
    return [`sentences file: expected { schemaVersion: ${SCHEMA_VERSION}, sentences: [...] }`];
  }
  const seen = new Set<string>();
  file.sentences.forEach((raw, i) => {
    if (!isObj(raw)) return void errs.push(`sentences[${i}]: must be an object`);
    const where = `sentence ${String(raw.id)}`;
    if (!isStr(raw.id) || !ID.test(raw.id)) errs.push(`${where}: id must be lowercase-kebab`);
    else if (seen.has(raw.id)) errs.push(`${where}: duplicate id`);
    else seen.add(raw.id);
    if (!Array.isArray(raw.tiles) || raw.tiles.length < 2 || !raw.tiles.every((t) => typeof t === "string" && TAMIL_ONLY.test(t))) {
      errs.push(`${where}: tiles must be at least two Tamil strings`);
    }
    if (!isStr(raw.translation)) errs.push(`${where}: translation is required`);
    if (!SENTENCE_PATTERNS.includes(raw.pattern as never)) errs.push(`${where}: pattern must be one of ${SENTENCE_PATTERNS.join(", ")}`);
    if (!isStr(raw.source ?? "")) errs.push(`${where}: source is required`);
    if (typeof raw.demo !== "boolean") errs.push(`${where}: demo must be true or false`);
    if (raw.demo === true && raw.reviewStatus === "reviewed") errs.push(`${where}: demo content cannot be marked reviewed`);
    if (!REVIEW_STATUSES.includes(raw.reviewStatus as never)) errs.push(`${where}: reviewStatus invalid`);
  });
  return errs;
}

export function validatePairs(file: unknown): string[] {
  const errs: string[] = [];
  if (!isObj(file) || file.schemaVersion !== SCHEMA_VERSION || !Array.isArray(file.pairs)) {
    return [`minimal-pairs file: expected { schemaVersion: ${SCHEMA_VERSION}, pairs: [...] }`];
  }
  const seen = new Set<string>();
  file.pairs.forEach((raw, i) => {
    if (!isObj(raw)) return void errs.push(`pairs[${i}]: must be an object`);
    const where = `pair ${String(raw.id)}`;
    if (!isStr(raw.id) || !ID.test(raw.id)) errs.push(`${where}: id must be lowercase-kebab`);
    else if (seen.has(raw.id)) errs.push(`${where}: duplicate id`);
    else seen.add(raw.id);
    if (!isStr(raw.contrast)) errs.push(`${where}: contrast is required`);
    const a = raw.a as Obj | undefined;
    const b = raw.b as Obj | undefined;
    for (const [name, side] of [["a", a], ["b", b]] as const) {
      if (!isObj(side) || !isStr(side.tamil) || !TAMIL_ONLY.test(String(side.tamil))) errs.push(`${where}: side ${name} needs Tamil text`);
      if (!isObj(side) || !isStr(side.gloss)) errs.push(`${where}: side ${name} needs a gloss`);
    }
    if (isObj(a) && isObj(b) && a.tamil === b.tamil) errs.push(`${where}: sides are identical`);
    if (!isStr(raw.source)) errs.push(`${where}: source is required`);
    if (typeof raw.demo !== "boolean") errs.push(`${where}: demo must be true or false`);
    if (raw.demo === true && raw.reviewStatus === "reviewed") errs.push(`${where}: demo content cannot be marked reviewed`);
    if (!REVIEW_STATUSES.includes(raw.reviewStatus as never)) errs.push(`${where}: reviewStatus invalid`);
  });
  return errs;
}

export type { WordsFile, LessonFile };
