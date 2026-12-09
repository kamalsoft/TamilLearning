"use client";

import Link from "next/link";
import { useState } from "react";
import pairsFile from "@/content/minimal-pairs.json";
import { buildPairQuestion, isCorrectChoice, type MinimalPair, type PairQuestion } from "@/lib/practice/minimal-pair";
import { speakTamil } from "@/lib/audio/speech";

const pairs = (pairsFile as { pairs: MinimalPair[] }).pairs;

export default function Pairs() {
  const [q, setQ] = useState<PairQuestion | null>(null);
  const [answer, setAnswer] = useState<"a" | "b" | null>(null);

  if (pairs.length === 0) {
    return (
      <div className="stack">
        <h1>Listening pairs</h1>
        <p className="card">
          No minimal-pair exercises yet. Pairs (for example retroflex and dental sounds) are added only after a
          Tamil reviewer has supplied and checked them. See <Link href="/speak">Speaking studio</Link>.
        </p>
      </div>
    );
  }

  const start = () => {
    const next = buildPairQuestion(pairs[Math.floor(Math.random() * pairs.length)], Math.random);
    setQ(next);
    setAnswer(null);
    speakTamil(next.pair[next.target].tamil);
  };

  return (
    <div className="stack">
      <h1>Listening pairs</h1>
      {!q && <button type="button" className="btn primary" onClick={start}>Start</button>}
      {q && (
        <>
          <p className="muted">{q.pair.contrast}</p>
          <div className="row">
            <button type="button" className="btn" onClick={() => speakTamil(q.pair[q.target].tamil)}>Hear again</button>
          </div>
          <div className="grid two" role="group" aria-label="Which word did you hear?">
            {(["a", "b"] as const).map((side) => (
              <button
                key={side}
                type="button"
                className="btn tamil"
                style={{ minHeight: 72, fontSize: "1.6rem" }}
                disabled={answer !== null}
                onClick={() => setAnswer(side)}
              >
                {q.pair[side].tamil}
              </button>
            ))}
          </div>
          {answer !== null && (
            <section className="card" aria-live="polite">
              <p style={{ margin: 0 }}>
                {isCorrectChoice(q, answer) ? "Correct." : "Not quite."} It was {q.pair[q.target].tamil} ({q.pair[q.target].gloss}).
              </p>
              <div className="row" style={{ justifyContent: "flex-end" }}>
                <button type="button" className="btn primary" onClick={start}>Next</button>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
