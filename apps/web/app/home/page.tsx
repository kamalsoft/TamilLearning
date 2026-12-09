"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useProfile } from "@/components/ProfileProvider";
import { DEMO_WORDS } from "@/lib/vocab/seed";
import { speakTamil } from "@/lib/audio/speech";

const PATHS = [
  { name: "Discover Tamil", desc: "Letters and sounds · practice", href: "/alphabet", live: true },
  { name: "Build Words", desc: "Vocabulary Atlas", href: "/words", live: true },
  { name: "Speak & Understand", desc: "Coming later", href: null, live: false },
  { name: "Read & Write", desc: "Coming later", href: null, live: false },
  { name: "Grammar & Mastery", desc: "Coming later", href: null, live: false },
];

export default function Home() {
  const { profile } = useProfile();
  // Day index is chosen after mount to avoid a server/client mismatch.
  const [dayIdx, setDayIdx] = useState(0);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydration-safe: pick day after mount
    setDayIdx(Math.floor(Date.now() / 86_400_000) % DEMO_WORDS.length);
  }, []);
  const word = DEMO_WORDS[dayIdx];

  const greet = profile.ageMode === "little" ? "Let's learn!" : "Continue your Tamil journey.";

  return (
    <div className="stack">
      <section className="hero" style={{ padding: 0, textAlign: "left" }}>
        <h1 className="tamil">வணக்கம்! Welcome back</h1>
        <p className="muted">{greet}</p>
      </section>

      <div className="card">
        <h2>Continue learning</h2>
        <p className="muted">Start with the chart of all 247 conventional letters.</p>
        <div className="row">
          <Link className="btn primary" href="/alphabet">Open the alphabet chart</Link>
        </div>
        <div className="row" aria-label="Other activities">
          <Link className="chip" href="/practice">Practice letters</Link>
          <Link className="chip" href="/practice/words">Practice words</Link>
          <Link className="chip" href="/speak">Speak</Link>
        </div>
      </div>

      <div className="card word-tile">
        <div style={{ flex: 1 }}>
          <p className="muted" style={{ margin: 0 }}>Today&apos;s word <span className="badge demo">Demo · unreviewed</span></p>
          <p className="tamil-word tamil" lang="ta">{word.tamil}</p>
          <p style={{ margin: 0 }}>{word.meaning}</p>
        </div>
        <button type="button" className="btn" aria-label={`Hear ${word.tamil}`} onClick={() => speakTamil(word.tamil)}>
          Hear
        </button>
      </div>

      <section>
        <h2 style={{ fontSize: "1.1rem" }}>Learning paths</h2>
        <div className="grid two">
          {PATHS.map((p) =>
            p.live && p.href ? (
              <Link key={p.name} href={p.href} className="card" style={{ textDecoration: "none", color: "inherit" }}>
                <strong>{p.name}</strong><br /><span className="muted">{p.desc}</span>
              </Link>
            ) : (
              <div key={p.name} className="card todo" aria-disabled="true">
                <strong>{p.name}</strong><br /><span className="muted">{p.desc}</span>
              </div>
            ),
          )}
        </div>
      </section>
    </div>
  );
}
