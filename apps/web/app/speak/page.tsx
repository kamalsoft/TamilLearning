"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { RecordPad } from "@/components/RecordPad";
import { ProgressBar } from "@/components/motion";
import { DEMO_WORDS } from "@/lib/vocab/seed";
import { ALPHABET, KIND_LABELS, type Letter } from "@/lib/tamil/alphabet";
import { speakTamil } from "@/lib/audio/speech";
import { listRecordedKeys } from "@/lib/audio/recordings";
import { PageHeader } from "@/components/PageTemplate";

// Anything you can record: every letter, the demo words, and any text you type (sentences, paragraphs).
// Each is recorded under its Tamil text, which is also the text the listen buttons play.
interface Item { text: string; label: string; kind: "letter" | "word" | "custom" }
const LETTER_ITEMS: Item[] = ALPHABET.map((l: Letter) => ({ text: l.glyph, label: l.kind === "aytham" ? "aytham" : KIND_LABELS[l.kind].english, kind: "letter" as const }));
const WORD_ITEMS: Item[] = DEMO_WORDS.map((w) => ({ text: w.tamil, label: w.meaning, kind: "word" as const }));
const TOTAL = LETTER_ITEMS.length + WORD_ITEMS.length;

const TABS = [
  { id: "letters", label: "Letters" },
  { id: "words", label: "Words" },
  { id: "text", label: "Sentences & paragraphs" },
] as const;
type TabId = (typeof TABS)[number]["id"];

// The studio: how to record, what is done, the current prompt, the recorder, then one list at a time.
export default function Speak() {
  const [item, setItem] = useState<Item>(LETTER_ITEMS[0]);
  const [tab, setTab] = useState<TabId>("letters");
  const [recorded, setRecorded] = useState<Set<string>>(new Set());
  const [draft, setDraft] = useState("");

  useEffect(() => {
    listRecordedKeys().then(setRecorded).catch(() => setRecorded(new Set()));
  }, []);

  const done = useMemo(() => {
    const known = [...LETTER_ITEMS, ...WORD_ITEMS].filter((i) => recorded.has(i.text)).length;
    return known;
  }, [recorded]);
  const isDone = (text: string) => recorded.has(text.normalize("NFC"));

  const markSaved = (text: string) => setRecorded((prev) => new Set(prev).add(text.normalize("NFC")));

  const useText = () => {
    const text = draft.trim().normalize("NFC");
    if (!text) return;
    setItem({ text, label: "Your text", kind: "custom" });
  };

  return (
    <div className="stack speak-page">
      <PageHeader eyebrow="Practice" title="Speaking studio" lead="Record your voice for letters, words, sentences and paragraphs. Listen buttons play your recording when Settings is set to My recordings." />

      <section className="card speak-howto" aria-labelledby="howto-title">
        <h2 id="howto-title">How to record</h2>
        <ol>
          <li>Pick a letter, a word, or type your own sentence.</li>
          <li>Press Record, say it once at normal speed, then press Stop.</li>
          <li>Listen. Keep the recording, or record again.</li>
        </ol>
        <p className="muted" style={{ margin: 0 }}>Recordings stay in this browser. Nothing is sent anywhere, and nothing is scored. <Link href="/settings">Listening settings</Link></p>
      </section>

      <section className="speak-progress" aria-label="Recording progress">
        <p><strong>{done}</strong> of {TOTAL} recorded</p>
        <ProgressBar value={done / TOTAL} label="Recorded items" />
      </section>

      <div className="speak-layout">
        <div className="speak-studio">
          <section className="card speak-prompt-card" aria-live="polite" aria-label="Current prompt">
            <p className="tamil speak-prompt" lang="ta">{item.text}</p>
            <div className="speak-prompt-meta">
              <p style={{ margin: 0 }}>{item.label}</p>
              <p className="speak-status">
                {isDone(item.text) ? <span className="badge">Recorded</span> : <span className="muted">Not recorded yet</span>}
              </p>
              <button type="button" className="btn" onClick={() => speakTamil(item.text)}>Listen</button>
            </div>
          </section>

          <section className="card stack" aria-labelledby="recorder-title">
            <h2 id="recorder-title">Your recording</h2>
            <RecordPad key={item.text} text={item.text} onSaved={markSaved} />
          </section>
        </div>

        <div className="speak-picker">
          <div className="tabs" role="tablist" aria-label="Speaking lists">
            {TABS.map((t) => (
              <button key={t.id} type="button" role="tab" id={`speak-tab-${t.id}`} aria-selected={tab === t.id} aria-controls={`speak-panel-${t.id}`} className="chip" onClick={() => setTab(t.id)}>
                {t.label}
              </button>
            ))}
          </div>

          {tab === "letters" && (
            <section role="tabpanel" id="speak-panel-letters" aria-labelledby="speak-tab-letters" className="stack">
              <p className="muted" style={{ margin: 0 }}>Tap a letter to record it. A dot marks letters already recorded.</p>
              <div className="speak-letters" role="group" aria-label="Letters to record">
                {LETTER_ITEMS.map((i) => (
                  <button key={i.text} type="button" className="glyph-cell speak-cell" aria-pressed={item.text === i.text} aria-label={`${i.text}${isDone(i.text) ? ", recorded" : ""}`} onClick={() => setItem(i)}>
                    <span className="g" aria-hidden="true">{i.text}</span>
                    {isDone(i.text) && <span className="done-dot" aria-hidden="true" />}
                  </button>
                ))}
              </div>
            </section>
          )}

          {tab === "words" && (
            <section role="tabpanel" id="speak-panel-words" aria-labelledby="speak-tab-words" className="stack">
              <p className="muted" style={{ margin: 0 }}>Demo words. Meanings are not verified.</p>
              <ul className="speak-list">
                {WORD_ITEMS.map((i) => (
                  <li key={i.text}>
                    <button type="button" className="speak-row" aria-pressed={item.text === i.text} onClick={() => setItem(i)}>
                      <span className="tamil" lang="ta">{i.text}</span>
                      <span className="muted">{i.label}</span>
                      {isDone(i.text) && <span className="badge">Recorded</span>}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {tab === "text" && (
            <section role="tabpanel" id="speak-panel-text" aria-labelledby="speak-tab-text" className="card stack">
              <label htmlFor="own-text"><strong>Type a sentence or paragraph</strong></label>
              <textarea id="own-text" className="input" rows={4} lang="ta" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Type Tamil text here" />
              <div className="row">
                <button type="button" className="btn primary" onClick={useText} disabled={!draft.trim()}>Use this text</button>
              </div>
              <p className="muted" style={{ margin: 0 }}>Record a sentence or paragraph here. It plays back from your recording in the same way as a word.</p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
