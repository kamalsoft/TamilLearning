"use client";

import { useState, useEffect } from "react";
import { ART } from "@/lib/art";

// Light motes drift over the picture. Positions are fixed so server and client render the same markup.
const MOTES = [
  { x: 12, y: 80, d: 11, delay: 0 }, { x: 27, y: 92, d: 13, delay: 3 }, { x: 41, y: 88, d: 10, delay: 6 },
  { x: 56, y: 95, d: 14, delay: 1.5 }, { x: 63, y: 84, d: 12, delay: 4.5 }, { x: 78, y: 90, d: 9, delay: 7 },
  { x: 90, y: 86, d: 13, delay: 2.5 }, { x: 34, y: 76, d: 11, delay: 8 },
];

export function HeroStage() {
  // Motes are shown after mount, so the first paint matches the server.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydration-safe: start effects after mount
    setReady(true);
  }, []);

  return (
    <div className="home-hero" aria-hidden="true">
      <div className="home-hero-img" style={{ backgroundImage: `url(${ART.heroModern})` }} />
      {ready && (
        <div className="home-motes">
          {MOTES.map((m, i) => (
            <span key={i} className="mote" style={{ left: `${m.x}%`, top: `${m.y}%`, animationDuration: `${m.d}s`, animationDelay: `${m.delay}s` }} />
          ))}
        </div>
      )}
    </div>
  );
}
