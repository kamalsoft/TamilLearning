"use client";

import { useMemo, useState } from "react";
import { ALPHABET, CONSONANTS, CONSONANT_GROUPS, KIND_LABELS, VOWEL_SIGNS, VOWELS, type ConsonantGroup, type Letter } from "@/lib/tamil/alphabet";
import { splitSyllables } from "@/lib/tamil/syllables";
import { DEMO_WORDS } from "@/lib/vocab/seed";
import { speakTamil } from "@/lib/audio/speech";
import { TracePad } from "@/components/TracePad";
import { PageHeader, Section } from "@/components/PageTemplate";

const BY_ID = new Map(ALPHABET.map((l) => [l.id, l]));
const uyirmei = (consonantRoman: string, vowelRoman: string) => BY_ID.get(`uyirmei:${consonantRoman}:${vowelRoman}`)!;
const mei = (consonantRoman: string) => BY_ID.get(`mei:${consonantRoman}`)!;
const uyir = (vowelRoman: string) => BY_ID.get(`uyir:${vowelRoman}`)!;

const JUMP = [
  { id: "vowels", label: "Vowels · உயிர்" },
  { id: "consonants", label: "Consonants · மெய்" },
  { id: "combined", label: "Combined · உயிர்மெய்" },
  { id: "aytham", label: "Aytham · ஃ" },
  { id: "signs", label: "Vowel signs" },
];

export default function AlphabetChart() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Letter | null>(null);

  const pick = (l: Letter) => {
    setSelected(l);
    speakTamil(l.glyph);
  };

  const searchHits = useMemo(() => {
    const q = query.trim();
    return q ? ALPHABET.filter((l) => l.glyph.includes(q)) : [];
  }, [query]);

  // Vocabulary words with the selected letter as a syllable (demo seed; unreviewed).
  const examples = useMemo(() => {
    if (!selected) return [];
    const matches = (syl: string) => (selected.kind === "mei" ? syl.endsWith(selected.glyph) : syl === selected.glyph);
    return DEMO_WORDS.filter((w) => splitSyllables(w.tamil).some(matches)).slice(0, 4);
  }, [selected]);

  const cell = (l: Letter, label?: string) => (
    <button
      type="button"
      className="cell-btn"
      aria-pressed={selected?.id === l.id}
      aria-label={label ?? l.glyph}
      onClick={() => pick(l)}
    >
      <span aria-hidden="true">{l.glyph}</span>
    </button>
  );

  return (
    <div className="stack">
      <PageHeader
        eyebrow="Script"
        title="Tamil alphabet"
        lead="The conventional teaching chart: vowels, consonants, combined letters and aytham. It is a traditional framework, not a full account of modern spelling or loanwords."
      >
        <ul className="count-bar" aria-label="Letter counts">
          <li><strong>12</strong>உயிர் vowels</li>
          <li><strong>18</strong>மெய் consonants</li>
          <li><strong>216</strong>உயிர்மெய் combined</li>
          <li><strong>1</strong>ஆய்தம்</li>
          <li><strong>247</strong>letters in total</li>
        </ul>
      </PageHeader>

      <nav className="jump-nav" aria-label="Jump to a section">
        {JUMP.map((j) => <a key={j.id} href={`#${j.id}`}>{j.label}</a>)}
      </nav>

      <label>
        <span className="sr-only">Find a letter</span>
        <input className="input" type="search" placeholder="Find a letter, for example கா" value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>
      {query.trim() && (
        <div className="glyph-grid" aria-label="Matching letters">
          {searchHits.map((l) => <button key={l.id} type="button" className="glyph-cell" aria-label={l.glyph} onClick={() => pick(l)}><span className="g" aria-hidden="true">{l.glyph}</span></button>)}
        </div>
      )}

      {selected && (
        <section className="card hero" aria-live="polite" aria-label="Selected letter">
          <p className="glyph-hero" aria-hidden="true">{selected.glyph}</p>
          <h2>{selected.kind === "uyir" ? `${selected.length} vowel` : KIND_LABELS[selected.kind].english}</h2>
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
          <TracePad glyph={selected.glyph} />
        </section>
      )}

      <Section id="vowels" title="Vowels · உயிர்" lead="Five short vowels, five long, and two diphthongs (ஐ, ஔ).">
        <div className="glyph-grid">
          {VOWELS.map((v) => {
            const l = uyir(v.roman);
            return <button key={l.id} type="button" className="glyph-cell" aria-pressed={selected?.id === l.id} aria-label={`${l.glyph}, ${l.length}`} onClick={() => pick(l)}>
              <span className="g" aria-hidden="true">{l.glyph}</span><span className="r">{l.length}</span>
            </button>;
          })}
        </div>
      </Section>

      <Section id="consonants" title="Consonants · மெய்" lead="Eighteen consonants in three groups of six. Each is written with the dot (புள்ளி) that removes its vowel.">
        {CONSONANT_GROUPS.map((g: ConsonantGroup) => (
          <div key={g} className="stack" style={{ gap: 6 }}>
            <p className="group-label"><span className="tamil">{g}</span> · {g === "வல்லினம்" ? "hard" : g === "மெல்லினம்" ? "soft" : "in-between"}</p>
            <div className="glyph-grid">
              {CONSONANTS.filter((c) => c.group === g).map((c) => {
                const l = mei(c.roman);
                return (
                  <button key={l.id} type="button" className="glyph-cell" aria-pressed={selected?.id === l.id} aria-label={l.glyph} onClick={() => pick(l)}>
                    <span className="g" aria-hidden="true">{l.glyph}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </Section>

      <Section id="combined" title="Combined · உயிர்மெய்" lead="Each consonant with each vowel: 18 × 12 = 216 letters. Scroll sideways; tap a letter.">
        <div className="table-wrap">
          <table className="chart-table">
            <caption className="sr-only">Combined letters: vowel signs down, consonants across</caption>
            <thead>
              <tr>
                <th className="row-head" scope="col">Vowel</th>
                {CONSONANT_GROUPS.map((g) => (
                  <th key={g} scope="colgroup" colSpan={6}>{g}</th>
                ))}
              </tr>
              <tr>
                <th className="row-head" scope="col" aria-label="Vowel">·</th>
                {CONSONANTS.map((c) => <th key={c.roman} scope="col">{c.glyph}</th>)}
              </tr>
            </thead>
            <tbody>
              {VOWELS.map((v) => (
                <tr key={v.roman}>
                  <th className="row-head" scope="row">{v.glyph}</th>
                  {CONSONANTS.map((c) => {
                    const l = uyirmei(c.roman, v.roman);
                    return <td key={l.id}>{cell(l)}</td>;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="aytham" title="Aytham · ஃ" lead="A special letter. It is counted in the 247 but has no row in the combined table.">
        <div className="card" style={{ display: "grid", justifyItems: "center", gap: 12 }}>
          <span className="g" style={{ fontSize: "4rem", lineHeight: 1.2, color: "var(--glyph)" }} aria-hidden="true">ஃ</span>
          <button type="button" className="btn" onClick={() => pick(BY_ID.get("aytham")!)}>Hear ஃ</button>
        </div>
      </Section>

      <Section id="signs" title="Vowel signs" lead="How each vowel sign joins a consonant. Shown on க, which carries அ on its own.">
        <div className="table-wrap">
          <table className="chart-table">
            <thead><tr><th scope="col">Vowel</th><th scope="col">Sign</th><th scope="col">With க</th><th scope="col" style={{ textAlign: "left" }}>Placement</th></tr></thead>
            <tbody>
              {VOWEL_SIGNS.map((s) => (
                <tr key={s.vowel}>
                  <th scope="row">{s.vowel}</th>
                  <td><span className="tamil">{s.sign || "—"}</span></td>
                  <td><span className="tamil" style={{ fontSize: "1.4rem" }}>{CONSONANTS[0].glyph}{s.sign}</span></td>
                  <td style={{ textAlign: "left" }} className="muted">{s.placement}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="muted" style={{ margin: 0 }}>A dot (புள்ளி) on a consonant means it has no vowel.</p>
      </Section>
    </div>
  );
}
