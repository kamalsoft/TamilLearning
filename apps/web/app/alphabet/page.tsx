"use client";

import { useMemo, useState } from "react";
import { ALPHABET, CONSONANT_GROUPS, CONSONANTS, KIND_LABELS, VOWEL_SIGNS, VOWELS, type ConsonantGroup, type Letter, type LetterKind } from "@/lib/tamil/alphabet";
import { splitSyllables } from "@/lib/tamil/syllables";
import { DEMO_WORDS } from "@/lib/vocab/seed";
import { speakTamil } from "@/lib/audio/speech";
import { TracePad } from "@/components/TracePad";

const TABS: LetterKind[] = ["uyir", "mei", "uyirmei", "aytham"];
const byKind = (k: LetterKind) => ALPHABET.filter((l) => l.kind === k);

function Cell({ l, onPick, selected }: { l: Letter; onPick: (l: Letter) => void; selected: boolean }) {
  return (
    <button type="button" className="glyph-cell" aria-pressed={selected} aria-label={l.glyph} onClick={() => onPick(l)}>
      <span className="g" aria-hidden="true">{l.glyph}</span>
      {l.length && <span className="r">{l.length === "short" ? "short" : "long"}</span>}
    </button>
  );
}

export default function AlphabetChart() {
  const [tab, setTab] = useState<LetterKind>("uyir");
  const [series, setSeries] = useState("a"); // uyirmei: which vowel series is shown
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Letter | null>(null);

  const searching = query.trim().length > 0;
  const searchHits = useMemo(() => {
    const q = query.trim();
    return ALPHABET.filter((l) => l.glyph.includes(q));
  }, [query]);

  const pick = (l: Letter) => {
    setSelected(l);
    speakTamil(l.glyph);
  };

  // Vocabulary words that contain the selected letter as a syllable (real words from the demo seed).
  const examples = useMemo(() => {
    if (!selected) return [];
    // A uyir or uyirmei letter must be a whole syllable; a mei letter closes a syllable (ends with pulli).
    const matches = (syl: string) => (selected.kind === "mei" ? syl.endsWith(selected.glyph) : syl === selected.glyph);
    return DEMO_WORDS.filter((w) => splitSyllables(w.tamil).some(matches)).slice(0, 4);
  }, [selected]);

  const seriesVowel = VOWELS.find((v) => v.roman === series) ?? VOWELS[0];
  const seriesLetters = ALPHABET.filter((l) => l.kind === "uyirmei" && l.id.endsWith(`:${series}`));

  return (
    <div className="stack">
      <h1>Tamil alphabet</h1>
      <p className="card" style={{ margin: 0 }}>
        <strong>247 letters</strong> = 12 உயிர் + 18 மெய் + 216 உயிர்மெய் + 1 ஆய்தம்
        <br />
        <span className="muted">A traditional teaching chart. It is not a full account of modern spelling or loanwords.</span>
      </p>

      <label>
        <span className="sr-only">Search letters</span>
        <input className="input" type="search" placeholder="Find a letter, for example கா" value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>

      {searching ? (
        <>
          <p className="muted" style={{ margin: 0 }}>{searchHits.length} matching letters</p>
          <div className="glyph-grid">
            {searchHits.map((l) => <Cell key={l.id} l={l} onPick={pick} selected={selected?.id === l.id} />)}
          </div>
        </>
      ) : (
        <>
          <div className="row" role="tablist" aria-label="Letter groups">
            {TABS.map((t) => (
              <button key={t} role="tab" type="button" className="chip" aria-selected={tab === t} onClick={() => setTab(t)}>
                <span className="tamil">{KIND_LABELS[t].tamil}</span>
              </button>
            ))}
          </div>

          {tab === "uyir" && (
            <div className="glyph-grid" aria-label="Vowels">
              {byKind("uyir").map((l) => <Cell key={l.id} l={l} onPick={pick} selected={selected?.id === l.id} />)}
            </div>
          )}

          {tab === "mei" && CONSONANT_GROUPS.map((g: ConsonantGroup) => (
            <section key={g} className="stack">
              <h2 style={{ fontSize: "1rem" }}>
                <span className="tamil">{g}</span> <span className="muted">· {g === "வல்லினம்" ? "hard" : g === "மெல்லினம்" ? "soft" : "in-between"}</span>
              </h2>
              <div className="glyph-grid">
                {ALPHABET.filter((l) => l.kind === "mei" && l.group === g).map((l) => (
                  <Cell key={l.id} l={l} onPick={pick} selected={selected?.id === l.id} />
                ))}
              </div>
            </section>
          ))}

          {tab === "uyirmei" && (
            <section className="stack">
              <p className="muted" style={{ margin: 0 }}>Pick a vowel sign, then a consonant.</p>
              <div className="scroll-row" role="radiogroup" aria-label="Vowel series">
                {VOWELS.map((v) => (
                  <button key={v.roman} type="button" role="radio" aria-checked={series === v.roman} className="chip" onClick={() => setSeries(v.roman)}>
                    <span className="tamil">{v.glyph}</span>
                  </button>
                ))}
              </div>
              <div className="glyph-grid">
                {seriesLetters.map((l) => <Cell key={l.id} l={l} onPick={pick} selected={selected?.id === l.id} />)}
              </div>
              <p className="muted" style={{ margin: 0 }}>Series {seriesVowel.glyph} · {seriesVowel.length}</p>
            </section>
          )}

          {tab === "aytham" && (
            <section className="card hero">
              <p className="glyph-hero" aria-hidden="true">ஃ</p>
              <h2>ஆய்தம்</h2>
              <p className="muted">A special letter. It is counted in the 247 but has no row in the uyirmei table.</p>
              <button type="button" className="btn" onClick={() => pick(ALPHABET.find((l) => l.kind === "aytham")!)}>Hear ஃ</button>
            </section>
          )}
        </>
      )}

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
          {selected.group && <p className="muted" style={{ margin: 0 }}><span className="tamil">{selected.group}</span></p>}
          <div className="row" style={{ justifyContent: "center" }}>
            <button type="button" className="btn primary" onClick={() => speakTamil(selected.glyph)}>Hear letter</button>
          </div>
          {examples.length > 0 && (
            <div className="stack" style={{ width: "100%" }}>
              <p className="muted" style={{ margin: 0 }}>Words with this letter <span className="badge demo">Demo · unreviewed</span></p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {examples.map((w) => (
                  <li key={w.id}>
                    <span className="tamil">{w.tamil}</span>{" "}
                    <span className="muted tamil">{splitSyllables(w.tamil).join(" · ")}</span> — {w.meaning}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className="muted" style={{ fontSize: "0.85rem", margin: 0 }}>Sound is from your device voice, not reviewed native audio.</p>
          <TracePad glyph={selected.glyph} />
        </section>
      )}

      <details className="card">
        <summary><strong>How vowel signs join a consonant</strong></summary>
        <p className="muted">Each consonant carries அ. A vowel sign changes it. The dot (புள்ளி) on a consonant means no vowel.</p>
        <div className="stack">
          {VOWEL_SIGNS.map((s) => (
            <div key={s.vowel} className="row" style={{ alignItems: "center" }}>
              <span className="glyph" style={{ fontSize: "1.8rem", width: 64 }} aria-label={`${CONSONANTS[0].glyph} with ${s.vowel}`}>
                {CONSONANTS[0].glyph}{s.sign}
              </span>
              <span className="muted" style={{ flex: 1 }}>{s.vowel} · {s.placement}</span>
            </div>
          ))}
        </div>
      </details>
    </div>
  );
}
