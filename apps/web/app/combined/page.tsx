"use client";

import { useEffect, useMemo, useState } from "react";
import { ALPHABET, CONSONANTS, CONSONANT_GROUPS, KIND_LABELS, VOWELS, type ConsonantGroup } from "@/lib/tamil/alphabet";
import { splitSyllables } from "@/lib/tamil/syllables";
import { DEMO_WORDS } from "@/lib/vocab/seed";
import { speakTamil } from "@/lib/audio/speech";
import { PageHeader } from "@/components/PageTemplate";

const BY_ID = new Map(ALPHABET.map((l) => [l.id, l]));
const uyirmei = (consonantRoman: string, vowelRoman: string) => BY_ID.get(`uyirmei:${consonantRoman}:${vowelRoman}`)!;
const GROUP_HINT: Record<ConsonantGroup, string> = { வல்லினம்: "hard", மெல்லினம்: "soft", இடையினம்: "in-between" };

type Pattern = "vertical" | "horizontal" | "diagonal";
type Cell = { r: number; c: number }; // r: vowel row, c: index into the consonants shown
const PATTERNS: [Pattern, string][] = [["vertical", "Vertical"], ["horizontal", "Horizontal"], ["diagonal", "Diagonal →"]];
const SPEEDS: [number, string][] = [[600, "Slow"], [400, "Normal"], [200, "Fast"]];

// Each step is one full line of cells: a column, a row, or a diagonal from top-left to bottom-right.
function buildSteps(pattern: Pattern, rows: number, cols: number): Cell[][] {
  const steps: Cell[][] = [];
  if (pattern === "vertical") {
    for (let c = 0; c < cols; c++) steps.push(Array.from({ length: rows }, (_, r) => ({ r, c })));
  } else if (pattern === "horizontal") {
    for (let r = 0; r < rows; r++) steps.push(Array.from({ length: cols }, (_, c) => ({ r, c })));
  } else {
    for (let k = 0; k <= rows + cols - 2; k++) {
      const line: Cell[] = [];
      for (let r = 0; r < rows; r++) {
        const c = k - r;
        if (c >= 0 && c < cols) line.push({ r, c });
      }
      steps.push(line);
    }
  }
  return steps;
}

// Wide screens show all 18 consonants; phones show one group at a time.
function useWide() {
  const [wide, setWide] = useState(true);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydration-safe: read the screen width after mount
    setWide(window.matchMedia("(min-width: 900px)").matches);
    const mq = window.matchMedia("(min-width: 900px)");
    const onChange = () => setWide(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return wide;
}

export default function CombinedChart() {
  const wide = useWide();
  const [group, setGroup] = useState<ConsonantGroup>("வல்லினம்");
  const [pattern, setPattern] = useState<Pattern>("vertical");
  const [speed, setSpeed] = useState(400);
  const [speak, setSpeak] = useState(false);
  const [selected, setSelected] = useState<Cell | null>(null);
  const [running, setRunning] = useState(false);
  const [stepIdx, setStepIdx] = useState(-1);

  const shown = useMemo(() => CONSONANTS.map((c, idx) => ({ c, idx })).filter(({ c }) => wide || c.group === group), [wide, group]);
  const steps = useMemo(() => buildSteps(pattern, VOWELS.length, shown.length), [pattern, shown.length]);

  const letterAt = (cell: Cell) => uyirmei(shown[cell.c].c.roman, VOWELS[cell.r].roman);

  // Advance the sweep one line per tick; stop after the last line and keep its last cell selected.
  useEffect(() => {
    if (!running) return;
    if (stepIdx >= steps.length) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- the sweep ended: keep its last cell selected
      setRunning(false);
      const last = steps[steps.length - 1]?.at(-1);
      if (last) setSelected(last);
      setStepIdx(-1);
      return;
    }
    const t = setTimeout(() => setStepIdx((s) => s + 1), speed);
    return () => clearTimeout(t);
  }, [running, stepIdx, steps, speed]);

  const sweepCells = running && stepIdx >= 0 && stepIdx < steps.length ? steps[stepIdx] : null;
  const focus: Cell | null = sweepCells ? sweepCells[sweepCells.length - 1] : selected;
  const focusLetter = focus ? letterAt(focus) : null;
  const litKey = new Set((sweepCells ?? (selected ? [selected] : [])).map((x) => `${x.r}:${x.c}`));

  // Speak the focus letter as the sweep reaches it (only when the speak switch is on).
  useEffect(() => {
    if (speak && running && focusLetter) speakTamil(focusLetter.glyph);
  }, [speak, running, focusLetter]);

  const play = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      // Reduced motion: no sweep, just land on the last line's last cell.
      const last = steps[steps.length - 1]?.at(-1) ?? null;
      setSelected(last);
      return;
    }
    setSelected(null);
    setStepIdx(0);
    setRunning(true);
  };
  const stop = () => {
    setRunning(false);
    setStepIdx(-1);
  };

  const pick = (cell: Cell) => {
    if (running) stop();
    setSelected(cell);
    speakTamil(letterAt(cell).glyph);
  };

  const examples = useMemo(() => {
    if (!focusLetter) return [];
    return DEMO_WORDS.filter((w) => splitSyllables(w.tamil).includes(focusLetter.glyph)).slice(0, 4);
  }, [focusLetter]);

  const groupIdx = CONSONANT_GROUPS.indexOf(group);
  const stepGroup = (d: number) => setGroup(CONSONANT_GROUPS[(groupIdx + d + CONSONANT_GROUPS.length) % CONSONANT_GROUPS.length]);

  const cellClass = (r: number, c: number) => {
    const key = `${r}:${c}`;
    const inLine = focus !== null && (focus.r === r || focus.c === c);
    const lit = litKey.has(key);
    const isFocus = focus !== null && focus.r === r && focus.c === c;
    const dim = focus !== null && !inLine && !lit;
    return ["cell-btn", lit && "is-lit", isFocus && "is-focus", inLine && !isFocus && "is-line", dim && "is-dim"].filter(Boolean).join(" ");
  };

  return (
    <div className="chart-page">
      <PageHeader
        eyebrow="Script"
        title="Combined chart · உயிர்மெய்"
        lead={wide ? "Each consonant with each vowel sign: 18 × 12 = 216 letters. Tap a letter, or play a sweep." : "Each consonant with each vowel sign. Choose a group, then tap a letter or play a sweep."}
      />

      {!wide && (
        <div className="chart-groups" role="group" aria-label="Consonant group">
          <button type="button" className="chip" aria-label="Previous group" onClick={() => stepGroup(-1)}>‹</button>
          {CONSONANT_GROUPS.map((g) => (
            <button key={g} type="button" className="chip" aria-pressed={group === g} onClick={() => setGroup(g)}>
              <span className="tamil">{g}</span> · {GROUP_HINT[g]}
            </button>
          ))}
          <button type="button" className="chip" aria-label="Next group" onClick={() => stepGroup(1)}>›</button>
        </div>
      )}

      <div className="chart-controls" role="group" aria-label="Sweep">
        <button type="button" className="btn primary" onClick={running ? stop : play}>{running ? "Stop" : "Play sweep"}</button>
        {PATTERNS.map(([p, label]) => (
          <button key={p} type="button" className="chip" aria-pressed={pattern === p} onClick={() => { stop(); setPattern(p); }}>{label}</button>
        ))}
        <label className="chart-speed">
          <span className="sr-only">Speed</span>
          <select className="select" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
            {SPEEDS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </label>
        <button type="button" className="chip" aria-pressed={speak} onClick={() => setSpeak((v) => !v)}>Speak as it passes</button>
      </div>

      <div className="chart-wrap">
        <table className="chart-table chart-fit">
          <caption className="sr-only">Combined letters: vowel signs down, consonants across</caption>
          <thead>
            <tr>
              <th className="row-head" scope="col">Vowel</th>
              {(wide ? CONSONANT_GROUPS : [group]).map((g) => {
                const n = shown.filter(({ c }) => c.group === g).length;
                return n > 0 ? <th key={g} scope="colgroup" colSpan={n}>{g}</th> : null;
              })}
            </tr>
            <tr>
              <th className="row-head" scope="col" aria-label="Vowel">·</th>
              {shown.map(({ c }, j) => <th key={c.roman} scope="col" className={focus && focus.c === j ? "is-head" : undefined}>{c.glyph}</th>)}
            </tr>
          </thead>
          <tbody>
            {VOWELS.map((v, i) => (
              <tr key={v.roman}>
                <th className={`row-head${focus && focus.r === i ? " is-head" : ""}`} scope="row">{v.glyph}</th>
                {shown.map(({ c }, j) => {
                  const l = uyirmei(c.roman, v.roman);
                  return (
                    <td key={l.id}>
                      <button
                        type="button"
                        className={cellClass(i, j)}
                        aria-pressed={focus !== null && focus.r === i && focus.c === j}
                        aria-label={l.glyph}
                        onClick={() => pick({ r: i, c: j })}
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

      {focusLetter && (
        <section className="card combined-detail" aria-live="polite" aria-label="Selected letter">
          <p className="combined-glyph-big" aria-hidden="true">{focusLetter.glyph}</p>
          <h2>{KIND_LABELS.uyirmei.english}{focus && <span className="muted"> · row {focus.r + 1}, column {focus.c + 1}</span>}</h2>
          {focusLetter.base !== undefined && focusLetter.sign !== undefined && (
            <div className="breakdown" aria-label="Letter parts">
              <span className="part tamil" aria-label={`consonant ${focusLetter.base}`}>{focusLetter.base}</span>
              <span className="op" aria-hidden="true">+</span>
              <span className="part tamil" aria-label={focusLetter.sign ? "vowel sign" : "no vowel sign"}>{focusLetter.sign || "—"}</span>
              <span className="op" aria-hidden="true">=</span>
              <span className="part tamil" aria-label={`letter ${focusLetter.glyph}`}>{focusLetter.glyph}</span>
            </div>
          )}
          <div className="row" style={{ justifyContent: "center" }}>
            <button type="button" className="btn primary" onClick={() => speakTamil(focusLetter.glyph)}>Hear letter</button>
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
