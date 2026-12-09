"use client";

import { useState } from "react";
import { RecordPad } from "@/components/RecordPad";
import { DEMO_WORDS } from "@/lib/vocab/seed";
import { ALPHABET } from "@/lib/tamil/alphabet";
import { speakTamil } from "@/lib/audio/speech";
import { PageHeader } from "@/components/PageTemplate";

// Items you can record: demo words and the vowels and consonants. Each is recorded under its Tamil text,
// which is also the text the listen buttons play, so a recording plays wherever that item is heard.
interface Item { text: string; label: string; group: "Words" | "Letters" }
const ITEMS: Item[] = [
  ...DEMO_WORDS.map((w) => ({ text: w.tamil, label: w.meaning, group: "Words" as const })),
  ...ALPHABET.filter((l) => l.kind === "uyir" || l.kind === "mei").map((l) => ({ text: l.glyph, label: "letter", group: "Letters" as const })),
];

export default function Speak() {
  const [item, setItem] = useState<Item>(ITEMS[0]);

  return (
    <div className="stack">
      <PageHeader eyebrow="Practice" title="Speaking studio" lead="Record yourself, then play it back. Choose in Settings whether listen buttons play the device voice or your recordings. Nothing is scored, and recordings stay in this browser." />
      <p className="notice"><span className="badge demo">Demo · unreviewed</span> Words come from the demo seed.</p>

      <div className="stack">
        <h2 style={{ fontSize: "1rem" }}>Words</h2>
        <div className="row" role="radiogroup" aria-label="Word to practise">
          {ITEMS.filter((i) => i.group === "Words").map((i) => (
            <button key={i.text} type="button" role="radio" aria-checked={item.text === i.text} className="chip tamil" onClick={() => setItem(i)}>
              {i.text}
            </button>
          ))}
        </div>
        <h2 style={{ fontSize: "1rem" }}>Letters</h2>
        <div className="row" role="radiogroup" aria-label="Letter to practise">
          {ITEMS.filter((i) => i.group === "Letters").map((i) => (
            <button key={i.text} type="button" role="radio" aria-checked={item.text === i.text} className="chip tamil" onClick={() => setItem(i)}>
              {i.text}
            </button>
          ))}
        </div>
      </div>

      <section className="card hero">
        <p className="tamil" style={{ fontSize: "2.4rem", fontWeight: 700, margin: 0 }} lang="ta">{item.text}</p>
        <p style={{ margin: 0 }}>{item.label}</p>
        <div className="row" style={{ justifyContent: "center" }}>
          <button type="button" className="btn" onClick={() => speakTamil(item.text)}>Listen</button>
        </div>
      </section>

      <section className="card stack">
        <h2>Your recording</h2>
        <RecordPad key={item.text} text={item.text} />
      </section>
    </div>
  );
}
