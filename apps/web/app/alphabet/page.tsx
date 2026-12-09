"use client";

import { useMemo, useState } from "react";
import { ALPHABET, KIND_LABELS, type Letter, type LetterKind } from "@/lib/tamil/alphabet";
import { speakTamil } from "@/lib/speech";

const TABS: LetterKind[] = ["uyir", "mei", "uyirmei", "aytham"];

export default function AlphabetChart() {
  const [tab, setTab] = useState<LetterKind>("uyir");
  const [query, setQuery] = useState("");
  const [showRoman, setShowRoman] = useState(true);
  const [selected, setSelected] = useState<Letter | null>(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALPHABET.filter((l) => l.kind === tab && (!q || l.glyph.includes(q) || l.romanization.toLowerCase().includes(q)));
  }, [tab, query]);

  return (
    <div className="stack">
      <h1>Tamil alphabet</h1>
      <p className="muted">
        The conventional 247-letter teaching chart: 12 uyir + 18 mei + 1 aytham + 216 uyirmei.
        It is a traditional learning framework, not a full account of modern spelling or loanwords.
      </p>

      <div className="row" role="tablist" aria-label="Letter groups">
        {TABS.map((t) => (
          <button key={t} role="tab" type="button" className="chip" aria-selected={tab === t} onClick={() => setTab(t)}>
            <span className="tamil">{KIND_LABELS[t].tamil}</span> · {KIND_LABELS[t].english.split(" · ")[0]}
          </button>
        ))}
      </div>

      <div className="row">
        <label style={{ flex: "1 1 220px" }}>
          <span className="sr-only">Search letters</span>
          <input className="input" type="search" placeholder="Search letter or romanization" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
        <label className="chip">
          <input type="checkbox" checked={showRoman} onChange={(e) => setShowRoman(e.target.checked)} /> Show romanization
        </label>
      </div>

      <p className="muted" style={{ margin: 0 }}>{visible.length} letters · <span className="badge draft">Romanization is a draft</span></p>

      <div className="glyph-grid">
        {visible.map((l) => (
          <button
            key={l.id}
            type="button"
            className="glyph-cell"
            aria-pressed={selected?.id === l.id}
            aria-label={`${l.glyph}${showRoman ? `, ${l.romanization}` : ""}`}
            onClick={() => {
              setSelected(l);
              speakTamil(l.glyph);
            }}
          >
            <span className="g" aria-hidden="true">{l.glyph}</span>
            {showRoman && <span className="r" aria-hidden="true">{l.romanization}</span>}
          </button>
        ))}
      </div>

      {selected && (
        <section className="card hero" aria-live="polite">
          <p className="glyph-hero" aria-hidden="true">{selected.glyph}</p>
          <h2>{showRoman ? selected.romanization : "Letter"}</h2>
          <p className="muted">{KIND_LABELS[selected.kind].english}</p>
          <div className="row" style={{ justifyContent: "center" }}>
            <button type="button" className="btn primary" onClick={() => speakTamil(selected.glyph)}>Hear letter</button>
          </div>
          <p className="muted" style={{ fontSize: "0.85rem" }}>
            Sound uses your device&apos;s text-to-speech voice, not reviewed native audio.
          </p>
        </section>
      )}
    </div>
  );
}
