"use client";

import { useMemo, useState } from "react";
import { ALPHABET, CONSONANTS, CONSONANT_GROUPS, KIND_LABELS, VOWELS, type Letter } from "@/lib/tamil/alphabet";
import { splitSyllables } from "@/lib/tamil/syllables";
import { DEMO_WORDS } from "@/lib/vocab/seed";
import { speakTamil } from "@/lib/audio/speech";
import { PageHeader } from "@/components/PageTemplate";

const BY_ID = new Map(ALPHABET.map((l) => [l.id, l]));
const uyirmei = (consonantRoman: string, vowelRoman: string) => BY_ID.get(`uyirmei:${consonantRoman}:${vowelRoman}`)!;

// The full combined chart: vowel signs down, consonants across. Tap a letter to hear it and see its parts.
export default function CombinedChart() {
  const [selected, setSelected] = useState<Letter | null>(null);

  const pick = (l: Letter) => {
    setSelected(l);
    speakTamil(l.glyph);
  };

  // Vocabulary words that use the selected letter as a syllable (demo seed; unreviewed).
  const examples = useMemo(() => {
    if (!selected) return [];
    return DEMO_WORDS.filter((w) => splitSyllables(w.tamil).includes(selected.glyph)).slice(0, 4);
  }, [selected]);

  return (
    <div className="stack">
      <PageHeader
        eyebrow="Script"
        title="Combined chart · உயிர்மெய்"
        lead="Each consonant with each vowel sign: 18 × 12 = 216 letters. Scroll sideways on a phone; tap a letter."
      />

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
                  return (
                    <td key={l.id}>
                      <button
                        type="button"
                        className="cell-btn"
                        aria-pressed={selected?.id === l.id}
                        aria-label={l.glyph}
                        onClick={() => pick(l)}
                      >
                        <span aria-hidden="true">{l.glyph}</span>
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <section className="card combined-detail" aria-live="polite" aria-label="Selected letter">
          <p className="combined-glyph-big" aria-hidden="true">{selected.glyph}</p>
          <h2>{KIND_LABELS.uyirmei.english}</h2>
          {selected.base !== undefined && selected.sign !== undefined && (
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
          {examples.length > 0 && (
            <div className="stack" style={{ width: "100%" }}>
              <p className="muted" style={{ margin: 0 }}>Words with this letter <span className="badge demo">Demo · unreviewed</span></p>
              <ul className="combined-words">
                {examples.map((w) => (
                  <li key={w.id}>
                    <span className="tamil">{w.tamil}</span>{" "}
                    <span className="muted tamil">{splitSyllables(w.tamil).join(" · ")}</span> — {w.meaning}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
