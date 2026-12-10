"use client";

import { useState } from "react";
import Link from "next/link";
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

const TABS = [
  { id: "words", label: "Words" },
  { id: "letters", label: "Letters" },
  { id: "recording", label: "Your recording" },
] as const;
type TabId = (typeof TABS)[number]["id"];

// One prompt on top; below it, one tab at a time: choose a word, choose a letter, or record.
export default function Speak() {
  const [item, setItem] = useState<Item>(ITEMS[0]);
  const [tab, setTab] = useState<TabId>("words");

  return (
    <div className="stack">
      <PageHeader eyebrow="Practice" title="Speaking studio" lead="Record yourself, then play it back. Choose in Settings whether listen buttons play the device voice or your recordings. Nothing is scored, and recordings stay in this browser." />
      <p className="notice"><span className="badge demo">Demo · unreviewed</span> Words come from the demo seed.</p>

      <section className="card hero" aria-live="polite" aria-label="Current prompt">
        <p className="tamil" style={{ fontSize: "2.4rem", fontWeight: 700, margin: 0 }} lang="ta">{item.text}</p>
        <p style={{ margin: 0 }}>{item.label}</p>
        <div className="row" style={{ justifyContent: "center" }}>
          <button type="button" className="btn" onClick={() => speakTamil(item.text)}>Listen</button>
        </div>
      </section>

      <div className="tabs" role="tablist" aria-label="Speaking sections">
        {TABS.map((t) => (
          <button key={t.id} type="button" role="tab" id={`speak-tab-${t.id}`} aria-selected={tab === t.id} aria-controls={`speak-panel-${t.id}`} className="chip" onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === "words" && (
        <section role="tabpanel" id="speak-panel-words" aria-labelledby="speak-tab-words" className="row" aria-label="Word to practise">
          {ITEMS.filter((i) => i.group === "Words").map((i) => (
            <button key={i.text} type="button" aria-pressed={item.text === i.text} className="chip tamil" onClick={() => setItem(i)}>
              {i.text}
            </button>
          ))}
        </section>
      )}

      {tab === "letters" && (
        <section role="tabpanel" id="speak-panel-letters" aria-labelledby="speak-tab-letters" className="row" aria-label="Letter to practise">
          {ITEMS.filter((i) => i.group === "Letters").map((i) => (
            <button key={i.text} type="button" aria-pressed={item.text === i.text} className="chip tamil" onClick={() => setItem(i)}>
              {i.text}
            </button>
          ))}
        </section>
      )}

      {tab === "recording" && (
        <section role="tabpanel" id="speak-panel-recording" aria-labelledby="speak-tab-recording" className="card stack">
          <h2>Your recording</h2>
          <RecordPad key={item.text} text={item.text} />
          <p className="muted" style={{ margin: 0 }}>Choose a word or letter in the other tabs first. <Link href="/settings">Listening settings</Link></p>
        </section>
      )}
    </div>
  );
}
