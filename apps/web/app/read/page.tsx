"use client";

import { EmptyState } from "@/components/EmptyState";
import { ART } from "@/lib/art";
import { useState } from "react";
import passagesFile from "@/content/passages.json";
import type { PassageRecord } from "@/lib/content/schema";
import { DEMO_WORDS } from "@/lib/vocab/seed";
import { lookupWord } from "@/lib/reader/lookup";
import { tokenize } from "@/lib/reader/tokenize";
import { speakTamil } from "@/lib/audio/speech";

const SPEEDS = [0.75, 1, 1.25] as const;
const passages = (passagesFile as { passages: PassageRecord[] }).passages;

export default function Reader() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [showTranslation, setShowTranslation] = useState(false);
  const [speed, setSpeed] = useState<(typeof SPEEDS)[number]>(1);
  const [looked, setLooked] = useState<string | null>(null);

    if (passages.length === 0) {
    return (
      <EmptyState
        art={ART.empty.reading}
        title="Reading"
        body="Short stories and dialogues will appear here. Until then, practise the words you already know."
        links={[{ href: "/words", label: "Vocabulary" }, { href: "/practice/words", label: "Practice words" }]}
      />
    );
  }

  const p = passages.find((x) => x.id === openId);
  if (!p) {
    return (
      <div className="stack">
        <h1>Reading</h1>
        <ul className="grid two" style={{ listStyle: "none", padding: 0 }}>
          {passages.map((x) => (
            <li key={x.id}><button type="button" className="card" onClick={() => setOpenId(x.id)}>{x.title}</button></li>
          ))}
        </ul>
      </div>
    );
  }

  const entry = looked !== null ? lookupWord(DEMO_WORDS, looked) : null;
  return (
    <div className="stack">
      <button type="button" className="btn" onClick={() => setOpenId(null)}>← All passages</button>
      <h1>{p.title}</h1>
      <div className="row" role="group" aria-label="Reading options">
        <button type="button" className="chip" aria-pressed={showTranslation} onClick={() => setShowTranslation((v) => !v)}>English translation</button>
        {SPEEDS.map((s) => (
          <button key={s} type="button" className="chip" aria-pressed={speed === s} onClick={() => setSpeed(s)}>{s}×</button>
        ))}
        <button type="button" className="btn" onClick={() => speakTamil(p.tamil, speed)}>Listen</button>
      </div>
      <p className="tamil" lang="ta" style={{ fontSize: "1.3rem", lineHeight: 2 }}>
        {tokenize(p.tamil).map((t, i) => (
          <button key={`${t.text}-${i}`} type="button" className="chip tamil" style={{ minHeight: 40, margin: 2 }} onClick={() => { setLooked(t.text); speakTamil(t.text, speed); }}>
            {t.raw}
          </button>
        ))}
      </p>
      {showTranslation && <p className="muted">{p.translation}</p>}
      {looked !== null && (
        <section className="card" aria-live="polite">
          {entry ? (
            <p style={{ margin: 0 }}><strong className="tamil">{entry.tamil}</strong> — {entry.meaning} <span className="badge demo">Demo</span></p>
          ) : (
            <p style={{ margin: 0 }}><strong className="tamil">{looked}</strong> — no entry yet.</p>
          )}
        </section>
      )}
    </div>
  );
}
