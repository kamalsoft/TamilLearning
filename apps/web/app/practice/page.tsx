"use client";

import Link from "next/link";
import { useState } from "react";
import { useProfile } from "@/components/ProfileProvider";
import { ALPHABET, KIND_LABELS, type LetterKind } from "@/lib/tamil/alphabet";
import { grade, pickSession } from "@/lib/practice/leitner";
import { buildQuestion, type Question } from "@/lib/practice/quiz";
import { speakTamil } from "@/lib/speech";

const SESSION_SIZE = 10;
const KINDS: LetterKind[] = ["uyir", "mei", "uyirmei", "aytham"];

interface Session {
  kind: LetterKind;
  questions: Question[];
  index: number;
  answer: string | null; // chosen letter id
  correct: number;
  startedAt: number; // review timestamp for this session
}

export default function Practice() {
  const { profile, update } = useProfile();
  const [kind, setKind] = useState<LetterKind>("uyir");
  const [session, setSession] = useState<Session | null>(null);
  const [done, setDone] = useState<{ correct: number; total: number } | null>(null);

  const start = () => {
    const pool = ALPHABET.filter((l) => l.kind === kind);
    // Single-letter kinds need distractors from the whole chart.
    const distractors = pool.length >= 4 ? pool : ALPHABET;
    const ids = pickSession(pool.map((l) => l.id), profile.letterReview, Date.now(), SESSION_SIZE);
    const questions = ids.map((id) => buildQuestion(pool.find((l) => l.id === id)!, distractors, Math.random));
    setDone(null);
    setSession({ kind, questions, index: 0, answer: null, correct: 0, startedAt: Date.now() });
  };

  const choose = (letterId: string) => {
    if (!session || session.answer) return;
    const q = session.questions[session.index];
    const correct = letterId === q.target.id;
    update({ letterReview: grade(profile.letterReview, q.target.id, correct, session.startedAt) });
    speakTamil(q.target.glyph);
    setSession({ ...session, answer: letterId, correct: session.correct + (correct ? 1 : 0) });
  };

  const next = () => {
    if (!session) return;
    if (session.index + 1 >= session.questions.length) {
      setDone({ correct: session.correct, total: session.questions.length });
      setSession(null);
      return;
    }
    setSession({ ...session, index: session.index + 1, answer: null });
  };

  if (done) {
    return (
      <div className="stack hero">
        <h1>Practice complete</h1>
        <p>You got {done.correct} of {done.total} right.</p>
        <p className="muted">Letters you miss come back sooner. Letters you know come back less often.</p>
        <div className="row" style={{ justifyContent: "center" }}>
          <button type="button" className="btn primary" onClick={start}>Practice again</button>
          <Link className="btn" href="/alphabet">Back to the chart</Link>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="stack">
        <h1>Letter practice</h1>
        <p className="muted">Hear or read a letter&apos;s sound, then pick its glyph. Sessions have {SESSION_SIZE} questions and no timer.</p>
        <div className="row" role="radiogroup" aria-label="Letter group">
          {KINDS.map((k) => (
            <button key={k} type="button" role="radio" aria-checked={kind === k} className="chip" onClick={() => setKind(k)}>
              <span className="tamil">{KIND_LABELS[k].tamil}</span>
            </button>
          ))}
        </div>
        <div className="row">
          <button type="button" className="btn primary" onClick={start}>Start practice</button>
        </div>
      </div>
    );
  }

  const q = session.questions[session.index];
  const answered = session.answer !== null;
  const chosen = session.questions[session.index].options.find((o) => o.id === session.answer);
  const isRight = session.answer === q.target.id;

  return (
    <div className="stack">
      <p className="muted" style={{ margin: 0 }}>Question {session.index + 1} of {session.questions.length}</p>
      <div className="card hero">
        <p className="glyph-hero" aria-hidden="true">{q.target.glyph}</p>
        <p className="sr-only">Letter sound: {q.target.romanization}</p>
        <p>Which sound is this letter?</p>
        <button type="button" className="btn" onClick={() => speakTamil(q.target.glyph)}>Hear again</button>
      </div>

      <div className="grid two" role="group" aria-label="Answer choices">
        {q.options.map((o) => {
          const isAnswer = o.id === q.target.id;
          const state = !answered ? "" : isAnswer ? " (correct)" : o.id === session.answer ? " (your choice)" : "";
          return (
            <button
              key={o.id}
              type="button"
              className="btn"
              style={{ minHeight: 64, fontSize: "1.1rem" }}
              disabled={answered && !isAnswer && o.id !== session.answer}
              onClick={() => choose(o.id)}
              aria-label={`${o.romanization}${state}`}
            >
              {o.romanization}
              {answered && isAnswer && <span aria-hidden="true"> ✓</span>}
              {answered && o.id === session.answer && !isAnswer && <span aria-hidden="true"> ✗</span>}
            </button>
          );
        })}
      </div>

      {answered && (
        <section className="card" aria-live="polite">
          <p style={{ margin: 0 }}>
            {isRight
              ? <strong>Correct. {q.target.glyph} is “{q.target.romanization}”.</strong>
              : <strong>Not quite. {q.target.glyph} is “{q.target.romanization}”, not “{chosen?.romanization}”.</strong>}
          </p>
          <p className="muted" style={{ fontSize: "0.85rem" }}>Romanization is a draft convention. Sound is from your device voice.</p>
          <div className="row" style={{ justifyContent: "flex-end" }}>
            <button type="button" className="btn primary" onClick={next}>
              {session.index + 1 >= session.questions.length ? "See results" : "Next"}
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
