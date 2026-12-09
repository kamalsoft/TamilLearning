"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useProfile } from "@/components/ProfileProvider";
import { ALPHABET, KIND_LABELS, type LetterKind } from "@/lib/tamil/alphabet";
import { grade, pickSession } from "@/lib/srs/sm2";
import { buildQuestion, type Question } from "@/lib/practice/quiz";
import type { Letter } from "@/lib/tamil/alphabet";
import { speakTamil } from "@/lib/audio/speech";
import { ART } from "@/lib/art";
import { addActiveDay, currentStreak, dayKey } from "@/lib/streak";
import { XP_CORRECT, XP_WRONG } from "@/lib/rank";
import { PageHeader } from "@/components/PageTemplate";

const SESSION_SIZE = 10;
const KINDS: LetterKind[] = ["uyir", "mei", "uyirmei", "aytham"];

interface Session {
  questions: Question<Letter>[];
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
  // Today's date is read after mount so server and client render the same markup.
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydration-safe: read date after mount
    setToday(dayKey(new Date()));
  }, []);

  const start = () => {
    const pool = ALPHABET.filter((l) => l.kind === kind);
    // Single-letter kinds need distractors from the whole chart.
    const distractors = pool.length >= 4 ? pool : ALPHABET;
    const ids = pickSession(pool.map((l) => l.id), profile.review, Date.now(), SESSION_SIZE);
    const questions = ids.map((id) => buildQuestion(pool.find((l) => l.id === id)!, distractors, Math.random));
    setDone(null);
    setSession({ questions, index: 0, answer: null, correct: 0, startedAt: Date.now() });
    speakTamil(questions[0].target.glyph);
  };

  const choose = (letterId: string) => {
    if (!session || session.answer) return;
    const q = session.questions[session.index];
    const correct = letterId === q.target.id;
    const today = dayKey(new Date());
    update({
      review: grade(profile.review, q.target.id, correct, session.startedAt),
      activeDays: addActiveDay(profile.activeDays, today),
      xp: profile.xp + (correct ? XP_CORRECT : XP_WRONG),
    });
    setSession({ ...session, answer: letterId, correct: session.correct + (correct ? 1 : 0) });
  };

  const next = () => {
    if (!session) return;
    if (session.index + 1 >= session.questions.length) {
      setDone({ correct: session.correct, total: session.questions.length });
      setSession(null);
      return;
    }
    const nextIndex = session.index + 1;
    speakTamil(session.questions[nextIndex].target.glyph);
    setSession({ ...session, index: nextIndex, answer: null });
  };

  if (done) {
    return (
      <div className="stack hero">
        <Image src={done.correct === done.total ? ART.badge.trophy : ART.badge.star} alt="" width={96} height={96} className="art" style={{ margin: "0 auto" }} />
        <h1><span aria-hidden="true">🎉 </span>Practice complete</h1>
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
        <PageHeader eyebrow="Practice" title="Letter practice" lead={`Listen to a letter's sound, then pick the letter. Sessions have ${SESSION_SIZE} questions and no timer.`} />
        <p className="muted">Listen to a letter&apos;s sound, then pick the letter. Sessions have {SESSION_SIZE} questions and no timer.</p>
        {today && (
          <p style={{ margin: 0 }}>
            <strong>{currentStreak(profile.activeDays, today)}</strong> {currentStreak(profile.activeDays, today) === 1 ? "day" : "days"} in a row
          </p>
        )}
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
  const chosen = q.options.find((o) => o.id === session.answer);
  const isRight = session.answer === q.target.id;

  return (
    <div className="stack">
      <p className="muted" style={{ margin: 0 }}>Question {session.index + 1} of {session.questions.length}</p>
      <div className="card hero" aria-live="polite">
        {answered ? (
          <>
            <p style={{ margin: 0 }}>
              {isRight
                ? <strong><span aria-hidden="true">✅ </span>Correct. This is {q.target.glyph}.</strong>
                : <strong><span aria-hidden="true">❌ </span>Not quite. This is {q.target.glyph}, not {chosen?.glyph}.</strong>}
            </p>
            <p className="muted" style={{ fontSize: "0.85rem", margin: 0 }}>Sound is from your device voice, not reviewed native audio.</p>
            <div className="row" style={{ justifyContent: "center" }}>
              <button type="button" className="btn primary" onClick={next}>
                {session.index + 1 >= session.questions.length ? "See results" : "Next"}
              </button>
            </div>
          </>
        ) : (
          <>
            <p style={{ margin: 0 }}>Which letter makes this sound?</p>
            <button type="button" className="btn primary" onClick={() => speakTamil(q.target.glyph)}>Hear the sound</button>
          </>
        )}
      </div>

      <div className="grid three" role="group" aria-label="Answer choices">
        {q.options.map((o) => {
          const isAnswer = o.id === q.target.id;
          const mark = !answered ? "" : isAnswer ? "correct" : o.id === session.answer ? "wrong" : "";
          const state = mark === "correct" ? " (correct)" : mark === "wrong" ? " (your choice)" : "";
          return (
            <button
              key={o.id}
              type="button"
              className={`btn glyph choice${mark ? " " + mark : ""}`}
              style={{ minHeight: 88, fontSize: "2.4rem" }}
              disabled={answered && !isAnswer && o.id !== session.answer}
              onClick={() => choose(o.id)}
              aria-label={`${o.glyph}${state}`}
            >
              {o.glyph}
              {mark === "correct" && <span aria-hidden="true"> ✅</span>}
              {mark === "wrong" && <span aria-hidden="true"> ❌</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
