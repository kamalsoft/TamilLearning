"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useProfile } from "@/components/ProfileProvider";
import { DEMO_WORDS } from "@/lib/vocab/seed";
import { speakTamil } from "@/lib/audio/speech";
import { ALPHABET } from "@/lib/tamil/alphabet";
import { summarize } from "@/lib/progress";
import { currentStreak, dayKey } from "@/lib/streak";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { ART } from "@/lib/art";

// Learning path steps. Emoji are decorative (aria-hidden); each step has a text label.
const PATH = [
  { label: "Letters", icon: "🔤", href: "/alphabet" },
  { label: "Words", icon: "📚", href: "/words" },
  { label: "Speak", icon: "🗣️", href: "/speak" },
  { label: "Stories", icon: "📖", href: null },
];

export default function Home() {
  const { profile } = useProfile();
  // Clock-dependent values are read after mount so server and client render the same markup.
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydration-safe: read clock after mount
    setNow(Date.now());
  }, []);

  const dayIdx = now === null ? 0 : Math.floor(now / 86_400_000) % DEMO_WORDS.length;
  const word = DEMO_WORDS[dayIdx];
  const streak = now === null ? 0 : currentStreak(profile.activeDays, dayKey(new Date(now)));
  const started = now === null ? 0 : summarize(profile.review, now).letters.started;
  const pct = Math.round((started / ALPHABET.length) * 100);
  const greet = profile.ageMode === "little" ? "Let's learn!" : "Continue your Tamil journey.";

  return (
    <div className="stack">
      <div className="banner" style={{ backgroundImage: `url(${ART.homeBanner})` }} aria-hidden="true" />
      <section style={{ padding: 0 }}>
        <h1 className="tamil">வணக்கம்! Welcome back</h1>
        <p className="muted">{greet}</p>
        <div style={{ marginTop: 8 }}><ThemeSwitcher /></div>
      </section>

      <div className="grid two">
        <div className="card">
          <p className="muted" style={{ margin: 0 }}>Daily streak</p>
          <p style={{ margin: "4px 0 0", fontSize: "2rem", fontWeight: 700 }}>
            <span aria-hidden="true">🔥 </span>{streak}
          </p>
          <p className="muted" style={{ margin: 0 }}>{streak === 1 ? "day" : "days"} in a row</p>
        </div>
        <div className="card row" style={{ alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <p className="muted" style={{ margin: 0 }}>Letters started</p>
            <p style={{ margin: "4px 0 0", fontWeight: 700 }}>{started} of {ALPHABET.length}</p>
          </div>
          <div
            role="img"
            aria-label={`${pct}% of the 247 letters started`}
            className="progress-ring"
            style={{ ["--pct" as string]: pct }}
          >
            <span>{pct}%</span>
          </div>
        </div>
      </div>

      <div className="card stack">
        <h2>Continue learning</h2>
        <p className="muted" style={{ margin: 0 }}>Practise letters with listening and recall.</p>
        <Link className="btn primary" href="/practice" style={{ width: "100%" }}>Start practice →</Link>
        <div className="row" aria-label="Other activities">
          <Link className="chip" href="/practice/words">Practice words</Link>
          <Link className="chip" href="/alphabet">Alphabet chart</Link>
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

      <section className="stack">
        <h2 style={{ fontSize: "1.1rem" }}>Your learning path</h2>
        <ol className="path" aria-label="Learning path">
          {PATH.map((p) => (
            <li key={p.label} className="path-step">
              {p.href ? (
                <Link href={p.href} className="path-link">
                  <span className="path-icon" aria-hidden="true">{p.icon}</span>
                  <span>{p.label}</span>
                </Link>
              ) : (
                <span className="path-link todo" aria-disabled="true">
                  <span className="path-icon" aria-hidden="true">{p.icon}</span>
                  <span>{p.label}<br /><span className="muted" style={{ fontSize: "0.75rem" }}>Coming later</span></span>
                </span>
              )}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
