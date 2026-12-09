"use client";

import { EmptyState } from "@/components/EmptyState";
import { ART } from "@/lib/art";
import sentencesFile from "@/content/sentences.json";
import { TileBuilder } from "@/components/TileBuilder";
import { useState } from "react";

interface SentenceRecord { id: string; tiles: string[]; translation: string; pattern: string; demo: boolean; reviewStatus: string }
const sentences = (sentencesFile as { sentences: SentenceRecord[] }).sentences;

export default function Build() {
  const [index, setIndex] = useState(0);
    if (sentences.length === 0) {
    return (
      <EmptyState
        art={ART.empty.builder}
        title="Sentence builder"
        body="Build simple Tamil sentences tile by tile. This is coming soon."
        links={[{ href: "/practice/words", label: "Practice words" }, { href: "/words", label: "Vocabulary" }]}
      />
    );
  }
  const s = sentences[index % sentences.length];
  return (
    <div className="stack">
      <h1>Sentence builder</h1>
      <p className="muted">English: {s.translation}</p>
      <TileBuilder key={s.id} answer={s.tiles} />
      <div className="row">
        <button type="button" className="btn" onClick={() => setIndex((i) => i + 1)}>Next sentence</button>
      </div>
    </div>
  );
}
