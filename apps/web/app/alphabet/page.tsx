"use client";

import { useMemo, useState } from "react";
import { ALPHABET, KIND_LABELS, type Letter, type LetterKind } from "@/lib/tamil/alphabet";
import { speakTamil } from "@/lib/audio/speech";
import { TracePad } from "@/components/TracePad";

const TABS: LetterKind[] = ["uyir", "mei", "uyirmei", "aytham"];

export default function AlphabetChart() {
  const [tab, setTab] = useState<LetterKind>("uyir");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Letter | null>(null);

  const visible = useMemo(() => {
    const q = query.trim();
    return ALPHABET.filter((l) => l.kind === tab && (!q || l.glyph.includes(q)));
  }, [tab, query]);

  return (
    <div className="stack">
      <h1>Tamil alphabet</h1>
      <details>
        <summary className="chip" style={{ width: "fit-content" }}>About this chart</summary>
        <p className="muted">
          The conventional 247-letter teaching chart: 12 uyir + 18 mei + 1 aytham + 216 uyirmei.
          It is a traditional learning framework, not a full account of modern spelling or loanwords.
        </p>
      </details>

      <div className="row" role="tablist" aria-label="Letter groups">
        {TABS.map((t) => (
          <button key={t} role="tab" type="button" className="chip" aria-selected={tab === t} onClick={() => setTab(t)}>
            <span className="tamil">{KIND_LABELS[t].tamil}</span> · {KIND_LABELS[t].english.split(" · ")[0]}
          </button>
        ))}
      </div>

      <label>
        <span className="sr-only">Search letters</span>
        <input className="input" type="search" placeholder="Search a letter" value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>

      <p className="muted" style={{ margin: 0 }}>{visible.length} letters</p>

      <div className="glyph-grid">
        {visible.map((l) => (
          <button
            key={l.id}
            type="button"
            className="glyph-cell"
            aria-pressed={selected?.id === l.id}
            aria-label={l.glyph}
            onClick={() => {
              setSelected(l);
              speakTamil(l.glyph);
            }}
          >
            <span className="g" aria-hidden="true">{l.glyph}</span>
          </button>
        ))}
      </div>

      {selected && (
        <section className="card hero" aria-live="polite">
          <p className="glyph-hero" aria-hidden="true">{selected.glyph}</p>
          <h2>{KIND_LABELS[selected.kind].english}</h2>
          {selected.kind === "uyirmei" && selected.base !== undefined && selected.sign !== undefined && (
            <div className="breakdown" aria-label="Letter parts">
              <span className="part tamil" aria-label={`consonant ${selected.base}`}>{selected.base}</span>
              <span className="op" aria-hidden="true">+</span>
              <span className="part tamil" aria-label={selected.sign ? "vowel sign" : "no vowel sign"}>{selected.sign || "—"}</span>
              <span className="op" aria-hidden="true">=</span>
              <span className="part tamil" aria-label={`letter ${selected.glyph}`}>{selected.glyph}</span>
            </div>
          )}
          <div className="row" style={{ justifyContent: "center" }}>
            <button type="button" className="btn primary" onClick={() => speakTamil(selected.glyph)}>Hear letter</button>
          </div>
          <p className="muted" style={{ fontSize: "0.85rem", margin: 0 }}>
            Sign names (kaal, kombu, vilangu) are not shown until a Tamil reviewer confirms them.
          </p>
          <TracePad glyph={selected.glyph} />
          <p className="muted" style={{ fontSize: "0.85rem" }}>
            Sound uses your device&apos;s text-to-speech voice, not reviewed native audio.
          </p>
        </section>
      )}
    </div>
  );
}
