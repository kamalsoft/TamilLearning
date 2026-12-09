// Journey map: curriculum stages in order, with a state derived from saved progress.
// A stage is completed when every item in it has been started. The first unfinished stage is active;
// later stages are locked. Stages with no progress tracking yet are "later" and never block.
import type { ReviewState } from "./srs/sm2";
import { ALPHABET, type LetterKind } from "./tamil/alphabet";
import { DEMO_WORDS } from "./vocab/seed";

export type NodeState = "completed" | "active" | "locked" | "later";

export interface JourneyNode {
  id: string;
  label: string; // Tamil where the reference chart gives it; otherwise English
  sub: string;
  href: string | null;
  done: number;
  total: number | null; // null when progress is not tracked
  state: NodeState;
}

interface StageDef {
  id: string;
  label: string;
  sub: string;
  href: string | null;
  count: (review: ReviewState) => number | null;
  total: number | null;
}

const lettersOf = (kind: LetterKind) => ALPHABET.filter((l) => l.kind === kind);
const startedIn = (kind: LetterKind) => (review: ReviewState) =>
  lettersOf(kind).filter((l) => review[l.id]).length;

const STAGES: StageDef[] = [
  { id: "vowels", label: "உயிர்", sub: "Vowels", href: "/alphabet", count: startedIn("uyir"), total: lettersOf("uyir").length },
  { id: "consonants", label: "மெய்", sub: "Consonants", href: "/alphabet", count: startedIn("mei"), total: lettersOf("mei").length },
  { id: "combined", label: "உயிர்மெய்", sub: "Combined", href: "/alphabet", count: startedIn("uyirmei"), total: lettersOf("uyirmei").length },
  { id: "aytham", label: "ஃ", sub: "Aytham", href: "/alphabet", count: startedIn("aytham"), total: lettersOf("aytham").length },
  {
    id: "words", label: "Words", sub: "Vocabulary", href: "/words",
    count: (r) => DEMO_WORDS.filter((w) => r[`word:${w.id}`]).length, total: DEMO_WORDS.length,
  },
  { id: "speak", label: "Speak", sub: "Speaking", href: "/speak", count: () => null, total: null },
];

export function buildJourney(review: ReviewState): JourneyNode[] {
  const base = STAGES.map((s) => {
    const done = s.count(review) ?? 0;
    const tracked = s.total !== null;
    return { ...s, done, tracked, complete: tracked && done >= (s.total as number) };
  });
  let activeAssigned = false;
  return base.map((s) => {
    let state: NodeState;
    if (!s.tracked) state = "later";
    else if (s.complete) state = "completed";
    else if (!activeAssigned) { state = "active"; activeAssigned = true; }
    else state = "locked";
    return { id: s.id, label: s.label, sub: s.sub, href: s.href, done: s.done, total: s.total, state };
  });
}
