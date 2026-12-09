"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useProfile } from "@/components/ProfileProvider";
import { grade, pickSession } from "@/lib/srs/sm2";
import { buildWordQuestion, DRILL_MODES, type DrillMode } from "@/lib/practice/word-quiz";
import type { Question } from "@/lib/practice/quiz";
import { DEMO_WORDS, type WordEntry } from "@/lib/vocab/seed";
import { speakTamil } from "@/lib/audio/speech";
import { ART } from "@/lib/art";
import { addActiveDay, currentStreak, dayKey } from "@/lib/streak";
import { XP_CORRECT, XP_WRONG } from "@/lib/rank";
import { PageHeader } from "@/components/PageTemplate";

const SESSION_SIZE = 8;
const key = (w: WordEntry) => `word:${w.id}`;

interface Session {
  mode: DrillMode;
  questions: Question<WordEntry>[];
  index: number;
  answer: string | null; // chosen word id
  correct: number;
  startedAt: number;
}

export default function WordPractice() {
  const { profile, update } = useProfile();
  const [session, setSession] = useState<Session | null>(null);
  const [done, setDone] = useState<{ correct: number; total: number } | null>(null);
  const [mode, setMode] = useState<DrillMode>("tamil-to-meaning");
  // Today's date is read after mount so server and client render the same markup.
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydration-safe: read date after mount
    setToday(dayKey(new Date()));
  }, []);

  const start = () => {
    const ids = pickSession(DEMO_WORDS.map(key), profile.review, Date.now(), SESSION_SIZE);
    const questions = ids.map((id) => buildWordQuestion(DEMO_WORDS.find((w) => key(w) === id)!, DEMO_WORDS, Math.random, mode));
    setDone(null);
    setSession({ mode, questions, index: 0, answer: null, correct: 0, startedAt: Date.now() });
    if (mode === "listening-to-meaning") speakTamil(questions[0].target.tamil);
  };

  const choose = (wordId: string) => {
    if (!session || session.answer) return;
    const q = session.questions[session.index];
    const correct = wordId === q.target.id;
    update({
      review: grade(profile.review, key(q.target), correct, session.startedAt),
      activeDays: addActiveDay(profile.activeDays, dayKey(new Date())),
      xp: profile.xp + (correct ? XP_CORRECT : XP_WRONG),
    });
    speakTamil(q.target.tamil);
    setSession({ ...session, answer: wordId, correct: session.correct + (correct ? 1 : 0) });
  };

  const next = () => {
    if (!session) return;
    if (session.index + 1 >= session.questions.length) {
      setDone({ correct: session.correct, total: session.questions.length });
      setSession(null);
      return;
    }
    const following = session.questions[session.index + 1];
    if (session.mode === "listening-to-meaning") speakTamil(following.target.tamil);
    setSession({ ...session, index: session.index + 1, answer: null });
  };

  if (done) {
    return (
      <div className="stack hero">
        <Image src={done.correct === done.total ? ART.badge.trophy : ART.badge.star} alt="" width={96} height={96} className="art" style={{ margin: "0 auto" }} />
        <h1><span aria-hidden="true">🎉 </span>Word practice complete</h1>
        <p>You got {done.correct} of {done.total} right.</p>
        <div className="row" style={{ justifyContent: "center" }}>
          <button type="button" className="btn primary" onClick={start}>Practice again</button>
          <Link className="btn" href="/words">Vocabulary Atlas</Link>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="stack">
        <PageHeader eyebrow="Practice" title="Word practice" lead={`Pick a drill type. ${SESSION_SIZE} questions, no timer.`} />
        <p className="muted">Pick a drill type. {SESSION_SIZE} questions, no timer.</p>
        {today && (
          <p style={{ margin: 0 }}>
            <strong>{currentStreak(profile.activeDays, today)}</strong> {currentStreak(profile.activeDays, today) === 1 ? "day" : "days"} in a row
          </p>
        )}
        <p className="notice"><span className="badge demo">Demo · unreviewed</span> Words and meanings come from the demo seed.</p>
        <div className="row" role="radiogroup" aria-label="Drill type">
          {DRILL_MODES.map((m) => (
            <button key={m.mode} type="button" role="radio" aria-checked={mode === m.mode} className="chip" onClick={() => setMode(m.mode)}>
              {m.label}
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
  const optionText = (w: WordEntry) => (session.mode === "meaning-to-tamil" ? w.tamil : w.meaning);
  const optionClass = session.mode === "meaning-to-tamil" ? "tamil" : "";
  const isRight = chosen?.id === q.target.id;

  return (
    <div className="stack">
      <p className="muted" style={{ margin: 0 }}>Question {session.index + 1} of {session.questions.length}</p>
      <div className="card hero" aria-live="polite">
        {answered ? (
          <>
            <p style={{ margin: 0 }}>
              {isRight
                ? <strong><span aria-hidden="true">✅ </span>Correct. {q.target.tamil} means “{q.target.meaning}”.</strong>
                : <strong><span aria-hidden="true">❌ </span>Not quite. {q.target.tamil} means “{q.target.meaning}”, not “{chosen && optionText(chosen)}”.</strong>}
            </p>
            <p className="muted" style={{ fontSize: "0.85rem", margin: 0 }}>Demo meaning, not verified by a reviewer.</p>
            <div className="row" style={{ justifyContent: "center" }}>
              <button type="button" className="btn primary" onClick={next}>
                {session.index + 1 >= session.questions.length ? "See results" : "Next"}
              </button>
            </div>
          </>
        ) : (
          <>
            {session.mode === "tamil-to-meaning" && (
              <p className="tamil" style={{ fontSize: "2.4rem", fontWeight: 700, margin: 0 }} lang="ta">{q.target.tamil}</p>
            )}
            {session.mode === "meaning-to-tamil" && <p style={{ fontSize: "1.3rem", margin: 0 }}>“{q.target.meaning}”</p>}
            {session.mode === "listening-to-meaning" && <p style={{ margin: 0 }}>Listen, then pick the meaning.</p>}
            <p style={{ margin: 0 }}>{session.mode === "meaning-to-tamil" ? "Which Tamil word means this?" : "What does this word mean?"}</p>
            <button type="button" className="btn" onClick={() => speakTamil(q.target.tamil)}>Hear word</button>
          </>
        )}
      </div>

      <div className="grid two" role="group" aria-label="Answer choices">
        {q.options.map((o) => {
          const isAnswer = o.id === q.target.id;
          const mark = !answered ? "" : isAnswer ? "correct" : o.id === session.answer ? "wrong" : "";
          return (
            <button
              key={o.id}
              type="button"
              className={`btn choice ${optionClass}${mark ? " " + mark : ""}`}
              style={{ minHeight: 64 }}
              disabled={answered && !isAnswer && o.id !== session.answer}
              onClick={() => choose(o.id)}
            >
              {optionText(o)}
              {mark === "correct" && <span aria-hidden="true"> ✅</span>}
              {mark === "wrong" && <span aria-hidden="true"> ❌</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
