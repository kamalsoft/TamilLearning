"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useProfile } from "@/components/ProfileProvider";
import { CATEGORIES, DEMO_WORDS } from "@/lib/vocab/seed";
import { searchWords, type SearchMode } from "@/lib/vocab/search";
import { speakTamil } from "@/lib/audio/speech";
import { wordArt } from "@/lib/art";
import { PageHeader } from "@/components/PageTemplate";

const MODES: [SearchMode, string][] = [["any", "Any"], ["tamil", "Tamil"], ["meaning", "Meaning"]];

// Results on the left as a short list; the chosen word's details on the right (pinned at the bottom on phones).
export default function Vocabulary() {
  const { profile, update } = useProfile();
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<SearchMode>("any");
  const [category, setCategory] = useState("All");
  const [picked, setPicked] = useState<string | null>(null);

  const results = useMemo(() => searchWords(DEMO_WORDS, { query, mode, category }), [query, mode, category]);
  const saved = new Set(profile.savedWords);
  const current = results.find((x) => x.id === picked) ?? results[0] ?? null;

  const toggleSave = (id: string) =>
    update({ savedWords: saved.has(id) ? profile.savedWords.filter((x) => x !== id) : [...profile.savedWords, id] });

  return (
    <div className="stack">
      <PageHeader eyebrow="Explore" title="Vocabulary Atlas" lead="Search Tamil words by script or meaning. Filter by topic. Tap a word to see its meaning." />
      <p className="notice"><span className="badge demo">Demo · unreviewed</span> These entries are sample data for the prototype. Meanings are not verified.</p>

      <div className="row">
        <label style={{ flex: "1 1 240px" }}>
          <span className="sr-only">Search words</span>
          <input className="input" type="search" placeholder="Search Tamil or meaning" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <label className="select-wide">
          <span className="sr-only">Search in</span>
          <select className="select" value={mode} onChange={(e) => setMode(e.target.value as SearchMode)}>
            {MODES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
      </div>

      <div className="scroll-row" role="group" aria-label="Category">
        {["All", ...CATEGORIES].map((c) => (
          <button key={c} type="button" className="chip" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>
        ))}
      </div>

      <div className="words-layout">
        <div className="words-list">
          <p className="muted" style={{ margin: 0 }}>{results.length} result{results.length === 1 ? "" : "s"}</p>
          {results.length === 0 && <p className="muted">No words match. Try another search or category.</p>}
          <ul className="word-rows">
            {results.map((x) => (
              <li key={x.id}>
                <button
                  type="button"
                  className="word-row"
                  aria-pressed={current?.id === x.id}
                  onClick={() => setPicked(x.id)}
                >
                  {wordArt(x.id) && <Image src={wordArt(x.id)!} alt="" width={40} height={40} className="art" />}
                  <span className="word-row-text">
                    <span className="tamil word-row-tamil" lang="ta">{x.tamil}</span>
                    <span className="muted">{x.meaning}</span>
                  </span>
                  {saved.has(x.id) && <span className="badge" aria-label="Saved">Saved</span>}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {current && (
          <aside className="card word-detail" aria-live="polite" aria-label="Selected word">
            {wordArt(current.id) && <Image src={wordArt(current.id)!} alt="" width={64} height={64} className="art" />}
            <div className="tamil word-detail-tamil" lang="ta">{current.tamil}</div>
            <div>{current.meaning}</div>
            <div className="row muted" style={{ fontSize: "0.85rem" }}>
              <span>{current.category}</span><span>· {current.level}</span>
            </div>
            <div className="actions">
              <button type="button" className="btn" aria-label={`Hear ${current.tamil}`} onClick={() => speakTamil(current.tamil)}>Hear</button>
              <button type="button" className="btn" aria-pressed={saved.has(current.id)} onClick={() => toggleSave(current.id)}>
                {saved.has(current.id) ? "Saved" : "Save"}
              </button>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
