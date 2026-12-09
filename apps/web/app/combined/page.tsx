"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ALPHABET, CONSONANTS, CONSONANT_GROUPS, KIND_LABELS, VOWELS, type ConsonantGroup, type Letter } from "@/lib/tamil/alphabet";
import { splitSyllables } from "@/lib/tamil/syllables";
import { DEMO_WORDS } from "@/lib/vocab/seed";
import { speakTamil } from "@/lib/audio/speech";
import { PageHeader } from "@/components/PageTemplate";

const BY_ID = new Map(ALPHABET.map((l) => [l.id, l]));
const uyirmei = (consonantRoman: string, vowelRoman: string) => BY_ID.get(`uyirmei:${consonantRoman}:${vowelRoman}`)!;
const GROUP_HINT: Record<ConsonantGroup, string> = { வல்லினம்: "hard", மெல்லினம்: "soft", இடையினம்: "in-between" };

// Combined letters: pick a vowel sign, then tap a consonant. 18 × 12 = 216 letters.
export default function Combined() {
  const [vowel, setVowel] = useState(VOWELS[0].roman);
  const [group, setGroup] = useState<ConsonantGroup | "all">("all");
  const [selected, setSelected] = useState<Letter | null>(null);

  const shown = CONSONANTS.filter((c) => group === "all" || c.group === group);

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
        title="Combined · உயிர்மெய்"
        lead="Each consonant joined with each vowel sign: 18 × 12 = 216 letters. Pick a vowel, then tap a letter."
      >
        <Link className="back-link" href="/alphabet">← Back to the chart</Link>
      </PageHeader>

      <div className="combined-bar" role="group" aria-label="Vowel sign">
        {VOWELS.map((v) => (
          <button key={v.roman} type="button" className="chip" aria-pressed={vowel === v.roman} onClick={() => setVowel(v.roman)}>
            <span className="tamil">{v.sign ? `க${v.sign}` : "க"}</span>
          </button>
        ))}
      </div>

      <div className="combined-bar" role="group" aria-label="Consonant group">
        <button type="button" className="chip" aria-pressed={group === "all"} onClick={() => setGroup("all")}>All</button>
        {CONSONANT_GROUPS.map((g) => (
          <button key={g} type="button" className="chip" aria-pressed={group === g} onClick={() => setGroup(g)}>
            <span className="tamil">{g}</span> · {GROUP_HINT[g]}
          </button>
        ))}
      </div>

      <div className="combined-grid" aria-label={`Letters with vowel sign ${vowel}`}>
        {shown.map((c) => {
          const l = uyirmei(c.roman, vowel);
          return (
            <button
              key={l.id}
              type="button"
              className="combined-tile"
              aria-pressed={selected?.id === l.id}
              aria-label={`${l.glyph}, ${c.glyph} with ${VOWELS.find((v) => v.roman === vowel)?.glyph}`}
              onClick={() => pick(l)}
            >
              <span className="combined-glyph" aria-hidden="true">{l.glyph}</span>
              <span className="combined-sub" aria-hidden="true">{c.glyph}</span>
            </button>
          );
        })}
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
