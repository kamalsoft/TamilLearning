"use client";

import { useState } from "react";
import { RecordPad } from "@/components/RecordPad";
import { DEMO_WORDS, type WordEntry } from "@/lib/vocab/seed";
import { speakTamil } from "@/lib/audio/speech";

export default function Speak() {
  const [word, setWord] = useState<WordEntry>(DEMO_WORDS[0]);

  return (
    <div className="stack">
      <h1>Speaking studio</h1>
      <p className="muted">
        Listen to the reference, record yourself, then play both back and compare.
        The reference is your device&apos;s text-to-speech voice, not a native recording. Nothing is scored.
      </p>
      <p className="notice"><span className="badge demo">Demo · unreviewed</span> Words come from the demo seed.</p>

      <div className="row" role="radiogroup" aria-label="Word to practise">
        {DEMO_WORDS.map((w) => (
          <button key={w.id} type="button" role="radio" aria-checked={word.id === w.id} className="chip tamil" onClick={() => setWord(w)}>
            {w.tamil}
          </button>
        ))}
      </div>

      <section className="card hero">
        <p className="tamil" style={{ fontSize: "2.4rem", fontWeight: 700, margin: 0 }} lang="ta">{word.tamil}</p>
        <p style={{ margin: 0 }}>{word.meaning}</p>
        <div className="row" style={{ justifyContent: "center" }}>
          <button type="button" className="btn" onClick={() => speakTamil(word.tamil)}>Hear reference</button>
        </div>
      </section>

      <section className="card stack">
        <h2>Your recording</h2>
        <RecordPad />
      </section>
    </div>
  );
}
