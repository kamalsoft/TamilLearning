"use client";

import { useEffect, useState } from "react";
import { ART } from "@/lib/art";

// Highlights sit at measured positions over the picture (percent of the hero box; centre and width).
// They are replaced by the separate item layers once the generator provides them.
const SPOTS = [
  { id: "book", x: 69, y: 86, w: 9, kind: "glow" },
  { id: "child", x: 84, y: 70, w: 4.5, kind: "glow" },
  { id: "lotus", x: 48, y: 86, w: 12, kind: "glow" },
  { id: "tree", x: 83, y: 20, w: 16, kind: "shadow" },
] as const;

// Light motes drift over the picture. Positions are fixed so server and client render the same markup.
const MOTES = [
  { x: 12, y: 80, d: 11, delay: 0 }, { x: 27, y: 92, d: 13, delay: 3 }, { x: 41, y: 88, d: 10, delay: 6 },
  { x: 56, y: 95, d: 14, delay: 1.5 }, { x: 63, y: 84, d: 12, delay: 4.5 }, { x: 78, y: 90, d: 9, delay: 7 },
  { x: 90, y: 86, d: 13, delay: 2.5 }, { x: 34, y: 76, d: 11, delay: 8 },
];

// The picture is drawn 6% larger on each side (inset -6%), so positions convert from hero to picture space.
const toStage = (v: number) => ((v + 6) / 112) * 100;
const toStageW = (w: number) => (w / 112) * 100;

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
      do { i = Math.floor(Math.random() * SPOTS.length); } while (i === last && SPOTS.length > 1);
      last = i;
      setActive(SPOTS[i].id);
      // Shine for a moment, then rest before the next random pick.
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
      <div className="home-hero-img" style={{ backgroundImage: `url(${ART.heroModern})` }}>
        {SPOTS.map((s) => (
          <span
            key={s.id}
            className={`hot hot-${s.kind}${active === s.id ? " is-on" : ""}`}
            style={{ left: `${toStage(s.x)}%`, top: `${toStage(s.y)}%`, width: `${toStageW(s.w)}%` }}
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
