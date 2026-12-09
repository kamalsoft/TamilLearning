"use client";

import { useMemo, useState } from "react";
import { useProfile } from "@/components/ProfileProvider";
import { CATEGORIES, DEMO_WORDS } from "@/lib/vocab/seed";
import { searchWords, type SearchMode } from "@/lib/vocab/search";
import { speakTamil } from "@/lib/audio/speech";
import { wordArt } from "@/lib/art";
import Image from "next/image";
import { PageHeader } from "@/components/PageTemplate";

const MODES: [SearchMode, string][] = [["any", "Any"], ["tamil", "Tamil"], ["meaning", "Meaning"]];

export default function Vocabulary() {
  const { profile, update } = useProfile();
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<SearchMode>("any");
  const [category, setCategory] = useState("All");

  const results = useMemo(() => searchWords(DEMO_WORDS, { query, mode, category }), [query, mode, category]);
  const saved = new Set(profile.savedWords);

  const toggleSave = (id: string) =>
    update({ savedWords: saved.has(id) ? profile.savedWords.filter((x) => x !== id) : [...profile.savedWords, id] });

  return (
    <div className="stack">
      <PageHeader eyebrow="Explore" title="Vocabulary Atlas" lead="Search Tamil words by script or meaning. Filter by topic and level." />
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

      <p className="muted" style={{ margin: 0 }}>{results.length} result{results.length === 1 ? "" : "s"}</p>

      <ul className="grid two" style={{ listStyle: "none", padding: 0 }}>
        {results.map((x) => (
          <li key={x.id} className="card">
            {wordArt(x.id) && <Image src={wordArt(x.id)!} alt="" width={64} height={64} className="art" style={{ float: "right" }} />}
            <div className="tamil-word tamil" lang="ta">{x.tamil}</div>
            <div>{x.meaning}</div>
            <div className="row muted" style={{ fontSize: "0.85rem", marginTop: 4 }}>
              <span>{x.category}</span><span>· {x.level}</span>
            </div>
            <div className="actions">
              <button type="button" className="btn" aria-label={`Hear ${x.tamil}`} onClick={() => speakTamil(x.tamil)}>Hear</button>
              <button type="button" className="btn" aria-pressed={saved.has(x.id)} onClick={() => toggleSave(x.id)}>
                {saved.has(x.id) ? "Saved" : "Save"}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
