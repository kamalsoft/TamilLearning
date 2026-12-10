"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { ALPHABET, CONSONANTS, CONSONANT_GROUPS, KIND_LABELS, VOWEL_SIGNS, VOWELS, type ConsonantGroup, type Letter } from "@/lib/tamil/alphabet";
import { splitSyllables } from "@/lib/tamil/syllables";
import { DEMO_WORDS } from "@/lib/vocab/seed";
import { speakTamil } from "@/lib/audio/speech";
import { TracePad } from "@/components/TracePad";
import { PageHeader } from "@/components/PageTemplate";

const BY_ID = new Map(ALPHABET.map((l) => [l.id, l]));
const mei = (consonantRoman: string) => BY_ID.get(`mei:${consonantRoman}`)!;
const uyir = (vowelRoman: string) => BY_ID.get(`uyir:${vowelRoman}`)!;

// One section per tab, so each screen shows one thing.
const TABS = [
  { id: "vowels", label: "Vowels · உயிர்" },
  { id: "consonants", label: "Consonants · மெய்" },
  { id: "signs", label: "Vowel signs" },
  { id: "aytham", label: "Aytham · ஃ" },
] as const;
type TabId = (typeof TABS)[number]["id"];

// Left: the selected letter, always in view. Right: search, then one chart section at a time.
export default function AlphabetChart() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Letter | null>(null);
  const [tab, setTab] = useState<TabId>("vowels");
  const detailRef = useRef<HTMLElement | null>(null);

  // On phones the detail sits above the chart, so scroll it into view when a letter is tapped lower down.
  const pick = (l: Letter) => {
    setSelected(l);
    speakTamil(l.glyph);
    requestAnimationFrame(() => detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const searchHits = useMemo(() => {
    const q = query.trim();
    const roman = q.toLowerCase();
    return q ? ALPHABET.filter((l) => l.glyph.includes(q) || l.romanization.toLowerCase().includes(roman)) : [];
  }, [query]);

  // Vocabulary words with the selected letter as a syllable (demo seed; unreviewed).
  const examples = useMemo(() => {
    if (!selected) return [];
    const matches = (syl: string) => (selected.kind === "mei" ? syl.endsWith(selected.glyph) : syl === selected.glyph);
    return DEMO_WORDS.filter((w) => splitSyllables(w.tamil).some(matches)).slice(0, 4);
  }, [selected]);

  return (
    <div className="stack alpha-page">
      <PageHeader
        eyebrow="Script"
        title="Tamil alphabet"
        lead="All 247 letters of the traditional chart. Tap a letter to hear it and see its parts. Search by letter or by sound, for example ka."
      >
        <ul className="count-bar" aria-label="Letter counts">
          <li><strong>12</strong>உயிர் vowels</li>
          <li><strong>18</strong>மெய் consonants</li>
          <li><strong>216</strong>உயிர்மெய் combined</li>
          <li><strong>1</strong>ஆய்தம்</li>
          <li><strong>247</strong>letters in total</li>
        </ul>
        <div className="row">
          <Link className="btn primary" href="/combined">Open the full chart</Link>
          <Link className="btn" href="/practice">Practise these letters</Link>
        </div>
      </PageHeader>

      <div className="alpha-layout">
        <section ref={detailRef} className="card alpha-detail" aria-live="polite" aria-label="Selected letter">
          {!selected && <p className="muted" style={{ margin: 0 }}>Tap a letter to hear it and see its parts here.</p>}
          {selected && (
            <>
              <div className="alpha-ref-row">
                <p className="alpha-ref-glyph tamil" aria-hidden="true">{selected.glyph}</p>
                <div className="alpha-ref-meta">
                  <h2>{selected.kind === "uyir" ? `${selected.length} vowel` : KIND_LABELS[selected.kind].english}</h2>
                  {selected.group && <p className="muted" style={{ margin: 0 }}><span className="tamil">{selected.group}</span></p>}
                  {selected.kind === "uyirmei" && selected.base !== undefined && selected.sign !== undefined && (
                    <div className="breakdown alpha-breakdown" aria-label="Letter parts">
                      <span className="part tamil" aria-label={`consonant ${selected.base}`}>{selected.base}</span>
                      <span className="op" aria-hidden="true">+</span>
                      <span className="part tamil" aria-label={selected.sign ? "vowel sign" : "no vowel sign"}>{selected.sign || "—"}</span>
                      <span className="op" aria-hidden="true">=</span>
                      <span className="part tamil" aria-label={`letter ${selected.glyph}`}>{selected.glyph}</span>
                    </div>
                  )}
                  <button type="button" className="btn primary" onClick={() => speakTamil(selected.glyph)}>Hear letter</button>
                </div>
              </div>
              {examples.length > 0 && (
                <details className="alpha-fold">
                  <summary>Words with this letter <span className="badge demo">Demo · unreviewed</span></summary>
                  <ul className="alpha-examples">
                    {examples.map((w) => (
                      <li key={w.id}>
                        <span className="tamil">{w.tamil}</span>{" "}
                        <span className="muted tamil">{splitSyllables(w.tamil).join(" · ")}</span> — {w.meaning}
                      </li>
                    ))}
                  </ul>
                </details>
              )}
              <details className="alpha-fold">
                <summary>Trace it</summary>
                <TracePad glyph={selected.glyph} />
              </details>
            </>
          )}
        </section>

        <div className="alpha-chart stack">
          <label>
            <span className="sr-only">Find a letter</span>
            <input className="input" type="search" placeholder="Search a letter or sound, for example கா or ka" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
          {query.trim() && (
            <div className="glyph-grid" aria-label="Matching letters">
              {searchHits.map((l) => <button key={l.id} type="button" className="glyph-cell" aria-pressed={selected?.id === l.id} aria-label={l.glyph} onClick={() => pick(l)}><span className="g" aria-hidden="true">{l.glyph}</span></button>)}
            </div>
          )}

          <div className="tabs" role="tablist" aria-label="Alphabet sections">
            {TABS.map((t) => (
              <button key={t.id} type="button" role="tab" id={`tab-${t.id}`} aria-selected={tab === t.id} aria-controls={`panel-${t.id}`} className="chip" onClick={() => setTab(t.id)}>
                {t.label}
              </button>
            ))}
          </div>

          {tab === "vowels" && (
            <section role="tabpanel" id="panel-vowels" aria-labelledby="tab-vowels" className="stack">
              <p className="muted" style={{ margin: 0 }}>Five short vowels, five long, and two diphthongs (ஐ, ஔ).</p>
              <div className="glyph-grid">
                {VOWELS.map((v) => {
                  const l = uyir(v.roman);
                  return <button key={l.id} type="button" className="glyph-cell" aria-pressed={selected?.id === l.id} aria-label={`${l.glyph}, ${l.length}`} onClick={() => pick(l)}>
                    <span className="g" aria-hidden="true">{l.glyph}</span><span className="r">{l.length}</span>
                  </button>;
                })}
              </div>
            </section>
          )}

          {tab === "consonants" && (
            <section role="tabpanel" id="panel-consonants" aria-labelledby="tab-consonants" className="stack">
              <p className="muted" style={{ margin: 0 }}>Eighteen consonants in three groups of six. Each is written with the dot (புள்ளி) that removes its vowel.</p>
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
            </section>
          )}

          {tab === "signs" && (
            <section role="tabpanel" id="panel-signs" aria-labelledby="tab-signs" className="stack">
              <p className="muted" style={{ margin: 0 }}>How each vowel sign joins a consonant. Shown on க, which carries அ on its own.</p>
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
            </section>
          )}

          {tab === "aytham" && (
            <section role="tabpanel" id="panel-aytham" aria-labelledby="tab-aytham" className="stack">
              <p className="muted" style={{ margin: 0 }}>A special letter. It is counted in the 247 but has no row in the combined table.</p>
              <div className="card" style={{ display: "grid", justifyItems: "center", gap: 12 }}>
                <span className="g" style={{ fontSize: "4rem", lineHeight: 1.2, color: "var(--glyph)" }} aria-hidden="true">ஃ</span>
                <button type="button" className="btn" onClick={() => pick(BY_ID.get("aytham")!)}>Hear ஃ</button>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
