"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useProfile } from "@/components/ProfileProvider";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { Heatmap } from "@/components/Heatmap";
import { DEMO_WORDS } from "@/lib/vocab/seed";
import { speakTamil } from "@/lib/audio/speech";
import { ALPHABET } from "@/lib/tamil/alphabet";
import { summarize } from "@/lib/progress";
import { currentStreak, dayKey } from "@/lib/streak";
import { rankFor } from "@/lib/rank";
import { ART, wordArt } from "@/lib/art";

// Learning path steps. Emoji are decorative (aria-hidden); each step has a text label.
const PATH = [
  { label: "Letters", icon: "🔤", href: "/alphabet" },
  { label: "Words", icon: "📚", href: "/words" },
  { label: "Speak", icon: "🗣️", href: "/speak" },
  { label: "Stories", icon: "📖", href: null },
];

// One practice session is 10 questions, which takes about two minutes.
const SESSION_MINUTES = 2;

export default function Home() {
  const { profile } = useProfile();
  // Clock-dependent values are read after mount so server and client render the same markup.
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydration-safe: read clock after mount
    setNow(Date.now());
  }, []);

  const today = now === null ? "" : dayKey(new Date(now));
  const dayIdx = now === null ? 0 : Math.floor(now / 86_400_000) % DEMO_WORDS.length;
  const word = DEMO_WORDS[dayIdx];
  const streak = now === null ? 0 : currentStreak(profile.activeDays, today);
  const sums = now === null ? null : summarize(profile.review, now);
  const started = sums?.letters.started ?? 0;
  const due = (sums?.letters.due ?? 0) + (sums?.words.due ?? 0);
  const pct = Math.round((started / ALPHABET.length) * 100);
  const rank = rankFor(profile.xp);
  const greet = profile.ageMode === "little" ? "Let's learn!" : "Continue your Tamil journey.";

  return (
    <div className="stack">
      <section style={{ padding: 0 }}>
        <div className="banner" style={{ backgroundImage: `url(${ART.homeBanner})` }} aria-hidden="true" />
        <h1 className="tamil" style={{ marginTop: 12 }}>வணக்கம்! Welcome back</h1>
        <p className="muted">{greet}</p>
        <div style={{ marginTop: 8 }}><ThemeSwitcher /></div>
      </section>

      <div className="bento">
        <section className="card bento-hero" aria-labelledby="hero-title">
          <h2 id="hero-title">Pick up where you left off</h2>
          <div className="row" style={{ alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <p style={{ margin: 0, fontWeight: 700 }}>{started} of {ALPHABET.length} letters started</p>
              <p className="muted" style={{ margin: "4px 0 0" }}>
                {due} due for review · about {SESSION_MINUTES} min per session
              </p>
            </div>
            <div role="img" aria-label={`${pct}% of the 247 letters started`} className="progress-ring" style={{ ["--pct" as string]: pct }}>
              <span>{pct}%</span>
            </div>
          </div>
          <Link className="btn primary" href="/practice" style={{ width: "100%" }}>Resume →</Link>
          <div className="row">
            <Link className="chip" href="/practice/words">Practise words</Link>
            <Link className="chip" href="/alphabet">Alphabet chart</Link>
          </div>
        </section>

        <section className="card bento-wide tile" aria-labelledby="momentum-title">
          <h2 id="momentum-title">Momentum</h2>
          <div className="row" style={{ alignItems: "flex-start", justifyContent: "space-between" }}>
            <div>
              <p className="muted" style={{ margin: 0 }}>Daily streak</p>
              <p style={{ margin: 0, fontSize: "2rem", fontWeight: 700 }}>
                <span aria-hidden="true">🔥 </span>{streak}
              </p>
              <p className="muted" style={{ margin: 0 }}>{streak === 1 ? "day" : "days"} in a row</p>
            </div>
            <div style={{ flex: 1, minWidth: 0, maxWidth: 260 }}>
              {today && <Heatmap activeDays={profile.activeDays} today={today} />}
            </div>
          </div>
          <div>
            <p style={{ margin: 0 }}>
              <strong>{rank.name}</strong> · {profile.xp} XP
              {rank.next && <span className="muted"> · {rank.toNext} XP to {rank.next}</span>}
            </p>
            <div className="xp-bar" style={{ ["--p" as string]: rank.progress }} role="progressbar" aria-label="XP to next rank" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(rank.progress * 100)}>
              <span />
            </div>
          </div>
        </section>

        <Link href="/practice" className="card quick" aria-label="Quick review, about 2 minutes">
          <span aria-hidden="true" style={{ fontSize: "1.8rem" }}>🎯</span>
          <strong>Quick review</strong>
          <span className="muted">~{SESSION_MINUTES} min</span>
        </Link>
        <Link href="/practice/words" className="card quick" aria-label="Word quiz, about 2 minutes">
          <span aria-hidden="true" style={{ fontSize: "1.8rem" }}>🧩</span>
          <strong>Word quiz</strong>
          <span className="muted">~{SESSION_MINUTES} min</span>
        </Link>
        <Link href="/speak" className="card quick" aria-label="Speak a word">
          <span aria-hidden="true" style={{ fontSize: "1.8rem" }}>🗣️</span>
          <strong>Speak</strong>
          <span className="muted">record and compare</span>
        </Link>

        <section className="card tile" aria-labelledby="word-title">
          <h2 id="word-title">Today&apos;s word <span className="badge demo">Demo</span></h2>
          {wordArt(word.id) && <Image src={wordArt(word.id)!} alt="" width={96} height={96} className="art" />}
          <p className="tamil-word tamil" lang="ta" style={{ margin: 0 }}>{word.tamil}</p>
          <p style={{ margin: 0 }}>{word.meaning}</p>
          <button type="button" className="btn" aria-label={`Hear ${word.tamil}`} onClick={() => speakTamil(word.tamil)}>Hear</button>
        </section>

        <section className="card bento-wide tile" aria-labelledby="path-title">
          <h2 id="path-title">Your learning path</h2>
          <Link className="chip" href="/journey" style={{ width: "fit-content" }}>Open journey map →</Link>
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
    </div>
  );
}
