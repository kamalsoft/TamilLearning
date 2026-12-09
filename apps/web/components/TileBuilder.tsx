"use client";

import { useState } from "react";
import { isCorrectOrder, shuffleTiles, tileFeedback } from "@/lib/practice/tiles";

// Tap a tile to add it to the sentence; tap a placed tile to return it.
export function TileBuilder({ answer, onDone }: { answer: string[]; onDone?: (correct: boolean) => void }) {
  // Shuffled once per mount; the parent remounts this component for each sentence (key).
  const [bank, setBank] = useState<string[]>(() => shuffleTiles(answer, Math.random));
  const [placed, setPlaced] = useState<{ tile: string; from: number }[]>([]);
  const [checked, setChecked] = useState<boolean | null>(null);

  const place = (i: number) => {
    setPlaced((p) => [...p, { tile: bank[i], from: i }]);
    setBank((b) => b.filter((_, j) => j !== i));
    setChecked(null);
  };
  const unplace = (i: number) => {
    const item = placed[i];
    setPlaced((p) => p.filter((_, j) => j !== i));
    setBank((b) => [...b, item.tile]);
    setChecked(null);
  };
  const check = () => {
    const ok = isCorrectOrder(placed.map((p) => p.tile), answer);
    setChecked(ok);
    onDone?.(ok);
  };
  const marks = checked !== null ? tileFeedback(placed.map((p) => p.tile), answer) : [];

  return (
    <div className="stack">
      <div className="card" aria-label="Your sentence" style={{ minHeight: 64 }}>
        <div className="row">
          {placed.length === 0 && <span className="muted">Tap tiles in order.</span>}
          {placed.map((p, i) => (
            <button
              key={`${p.tile}-${i}`}
              type="button"
              className="chip tamil"
              style={{ borderColor: checked === null ? undefined : marks[i] ? "var(--success)" : "var(--warn)" }}
              onClick={() => unplace(i)}
              aria-label={`${p.tile}, tap to return`}
            >
              {p.tile}
              {checked !== null && <span aria-hidden="true"> {marks[i] ? "✓" : "✗"}</span>}
            </button>
          ))}
        </div>
      </div>
      <div className="row" role="group" aria-label="Word tiles">
        {bank.map((t, i) => (
          <button key={`${t}-${i}`} type="button" className="btn tamil" onClick={() => place(i)}>{t}</button>
        ))}
      </div>
      <div className="row">
        <button type="button" className="btn primary" onClick={check} disabled={placed.length !== answer.length}>Check order</button>
        {checked !== null && (
          <p role="status" style={{ margin: 0 }}>{checked ? "Correct order." : "Not quite. Check the marked tiles."}</p>
        )}
      </div>
    </div>
  );
}
