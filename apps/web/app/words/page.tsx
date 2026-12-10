"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useProfile } from "@/components/ProfileProvider";
import { ProgressBar } from "@/components/motion";
import { CATEGORIES, DEMO_WORDS } from "@/lib/vocab/seed";
import { searchWords, type SearchMode } from "@/lib/vocab/search";
import { speakTamil } from "@/lib/audio/speech";
import { wordArt } from "@/lib/art";
import { PageHeader } from "@/components/PageTemplate";

const MODES: [SearchMode, string][] = [["any", "Any"], ["tamil", "Tamil"], ["meaning", "Meaning"]];
const PAGE_SIZE = 24; // show a screenful at a time; a long list is easier to start with

const CHEER = ["Let's start!", "Nice, keep going!", "Great job!", "Wow, you're learning fast!"];

// Big picture cards: tap a card to hear the word. Pick one to see it large and save it.
export default function Vocabulary() {
  const { profile, update } = useProfile();
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<SearchMode>("any");
  const [category, setCategory] = useState("All");
  const [picked, setPicked] = useState<string | null>(null);
  const [shown, setShown] = useState(PAGE_SIZE);

  const results = useMemo(() => searchWords(DEMO_WORDS, { query, mode, category }), [query, mode, category]);
  const saved = new Set(profile.savedWords);
  const savedCount = DEMO_WORDS.filter((w) => saved.has(w.id)).length;
  const current = results.find((x) => x.id === picked) ?? results[0] ?? null;
  const visible = results.slice(0, shown);

  const toggleSave = (id: string) =>
    update({ savedWords: saved.has(id) ? profile.savedWords.filter((x) => x !== id) : [...profile.savedWords, id] });

  // Tapping a card shows it large and says the word aloud.
  const pick = (id: string, tamil: string) => {
    setPicked(id);
    speakTamil(tamil);
  };

  const cheer = CHEER[Math.min(CHEER.length - 1, Math.floor(savedCount / 10))];

  return (
    <div className="stack words-page">
      <PageHeader eyebrow="Explore" title="Tamil words" lead="Tap a picture to hear the word. Save the ones you like." />

      <section className="card words-progress" aria-label="Your words">
        <p><strong>{savedCount}</strong> of {DEMO_WORDS.length} words saved · {cheer}</p>
        <ProgressBar value={savedCount / DEMO_WORDS.length} label="Saved words" />
      </section>

      <p className="notice"><span className="badge demo">Demo · unreviewed</span> Sample words for the prototype. Meanings are not verified.</p>

      <section className="card words-toolbar" aria-label="Search and filter">
        <label>
          <span className="sr-only">Search words</span>
          <input className="input" type="search" placeholder="Find a word" value={query} onChange={(e) => { setQuery(e.target.value); setShown(PAGE_SIZE); }} />
        </label>
        <div className="words-modes" role="group" aria-label="Search in">
          {MODES.map(([v, l]) => (
            <button key={v} type="button" className="chip" aria-pressed={mode === v} onClick={() => setMode(v)}>{l}</button>
          ))}
        </div>
        <div className="scroll-row" role="group" aria-label="Topic">
          {["All", ...CATEGORIES].map((c) => (
            <button key={c} type="button" className="chip" aria-pressed={category === c} onClick={() => { setCategory(c); setShown(PAGE_SIZE); }}>{c}</button>
          ))}
        </div>
      </section>

      <div className="words-layout">
        {current && (
          <aside className="card word-detail" aria-live="polite" aria-label="Selected word">
            {wordArt(current.id) && <Image src={wordArt(current.id)!} alt="" width={120} height={120} className="art word-detail-art" />}
            <div className="tamil word-detail-tamil" lang="ta">{current.tamil}</div>
            <div className="word-detail-meaning">{current.meaning}</div>
            <div className="muted" style={{ fontSize: "0.9rem" }}>{current.category}</div>
            <div className="word-detail-actions">
              <button type="button" className="btn primary" aria-label={`Hear ${current.tamil}`} onClick={() => speakTamil(current.tamil)}>🔊 Hear it</button>
              <button type="button" className="btn" aria-pressed={saved.has(current.id)} onClick={() => toggleSave(current.id)}>
                {saved.has(current.id) ? "⭐ Saved" : "☆ Save"}
              </button>
            </div>
          </aside>
        )}

        <div className="word-grid-wrap">
          <p className="muted" style={{ margin: "0 0 8px" }}>{results.length} word{results.length === 1 ? "" : "s"}</p>
          {results.length === 0 && <p className="muted">No words yet. Try another search or topic.</p>}
          <ul className="word-grid">
            {visible.map((x) => (
              <li key={x.id}>
                <button type="button" className="word-card" aria-pressed={current?.id === x.id} aria-label={`${x.tamil}, ${x.meaning}`} onClick={() => pick(x.id, x.tamil)}>
                  <span className="word-card-art">
                    {wordArt(x.id) ? <Image src={wordArt(x.id)!} alt="" width={96} height={96} className="art" /> : <span className="tamil word-card-letter" aria-hidden="true">{x.tamil.charAt(0)}</span>}
                  </span>
                  <span className="tamil word-card-tamil" lang="ta">{x.tamil}</span>
                  <span className="muted word-card-meaning">{x.meaning}</span>
                  {saved.has(x.id) && <span className="badge word-card-star" aria-hidden="true">⭐</span>}
                </button>
              </li>
            ))}
          </ul>
          {results.length > shown && (
            <div className="row" style={{ justifyContent: "center", marginTop: 12 }}>
              <button type="button" className="btn primary" onClick={() => setShown((n) => n + PAGE_SIZE)}>Show more words</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
