"use client";

import { useEffect, useState } from "react";
import { ART } from "@/lib/art";

// The hero is one scene in layers: a base plate, then transparent layers. Some layers are always visible, others appear on their turn.
// Each layer is the same size as the plate, so its edges sit exactly over the item.
// One item is highlighted at a time, picked at random, with a glow, shimmer, emboss or shadow.
const LAYERS = [
  // Always visible: the pond and the students keep the scene lively without covering the school.
  { id: "pond", src: ART.layers.pond, effect: "shimmer", rest: 1 },
  { id: "studying", src: ART.layers.studying, effect: "emboss", rest: 1 },
  // Appear on their turn: the open book and the tree, which would otherwise cover the school.
  { id: "book", src: ART.layers.book, effect: "glow", rest: 0 },
  { id: "tree", src: ART.layers.tree, effect: "shadow", rest: 0 },
] as const;

// Light motes drift over the scene. Positions are fixed so server and client render the same markup.
const MOTES = [
  { x: 12, y: 80, d: 11, delay: 0 }, { x: 27, y: 92, d: 13, delay: 3 }, { x: 41, y: 88, d: 10, delay: 6 },
  { x: 56, y: 95, d: 14, delay: 1.5 }, { x: 63, y: 84, d: 12, delay: 4.5 }, { x: 78, y: 90, d: 9, delay: 7 },
  { x: 90, y: 86, d: 13, delay: 2.5 }, { x: 34, y: 76, d: 11, delay: 8 },
];

export function HeroStage() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    // Reduced motion: no cycling; the book keeps a soft glow.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setActive("book"), 0);
      return () => clearTimeout(t);
    }
    let last = -1;
    let timer: ReturnType<typeof setTimeout>;
    const pick = () => {
      let i: number;
      do { i = Math.floor(Math.random() * LAYERS.length); } while (i === last && LAYERS.length > 1);
      last = i;
      setActive(LAYERS[i].id);
      // Shine for a moment, rest, then pick again.
      timer = setTimeout(() => {
        setActive(null);
        timer = setTimeout(pick, 1500);
      }, 2600);
    };
    timer = setTimeout(pick, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="home-hero" aria-hidden="true">
      <div className="home-hero-img">
        <div className="layer layer-base" style={{ backgroundImage: `url(${ART.heroBase})` }} />
        {LAYERS.map((l) => (
          <div
            key={l.id}
            className={`layer layer-${l.effect}${active === l.id ? " is-on" : ""}`}
            style={{ backgroundImage: `url(${l.src})`, ["--rest" as string]: l.rest }}
          />
        ))}
      </div>
      <div className="home-motes">
        {MOTES.map((m, i) => (
          <span key={i} className="mote" style={{ left: `${m.x}%`, top: `${m.y}%`, animationDuration: `${m.d}s`, animationDelay: `${m.delay}s` }} />
        ))}
      </div>
    </div>
  );
}
