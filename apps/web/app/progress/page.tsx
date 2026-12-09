"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useProfile } from "@/components/ProfileProvider";
import { summarize, type Tally } from "@/lib/progress";
import { currentStreak, dayKey as dayKeyOf } from "@/lib/streak";
import { PageHeader } from "@/components/PageTemplate";

const SKILLS: { name: string; tracked: "letters" | "words" | null }[] = [
  { name: "Script", tracked: "letters" },
  { name: "Vocabulary", tracked: "words" },
  { name: "Listening", tracked: null },
  { name: "Speaking", tracked: null },
  { name: "Reading", tracked: null },
  { name: "Writing", tracked: null },
  { name: "Grammar", tracked: null },
];

function Row({ label, t }: { label: string; t: Tally }) {
  return (
    <div className="card stack">
      <h2>{label}</h2>
      <p style={{ margin: 0 }}>{t.started} of {t.total} started · {t.strong} strong · {t.due} due now</p>
      {t.started === 0 && <p style={{ margin: 0 }}>Nothing yet. Answer a practice question and it appears here.</p>}
      <p className="muted" style={{ margin: 0, fontSize: "0.85rem" }}>
        “Strong” means recalled correctly several times in a row. This is not a fluency score.
      </p>
    </div>
  );
}

export default function Progress() {
  const { profile } = useProfile();
  // Compute "due now" after mount so server and client render the same markup.
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydration-safe: read clock after mount
    setNow(Date.now());
  }, []);
  const s = summarize(profile.review, now ?? 0);
  const today = now !== null ? dayKeyOf(new Date(now)) : null;
  const streak = today ? currentStreak(profile.activeDays, today) : 0;

  return (
    <div className="stack">
      <PageHeader eyebrow="Your data" title="Progress" lead="What you have started, what is strong, and what is due. Stays in this browser." />
      <div className="card">
        <h2>Streak</h2>
        <p style={{ margin: 0 }}>{streak} {streak === 1 ? "day" : "days"} in a row</p>
        <p className="muted" style={{ margin: 0, fontSize: "0.85rem" }}>A day counts when you answer at least one practice question.</p>
      </div>

      <section className="card stack" aria-label="Skills">
        <h2>Skills</h2>
        <p style={{ margin: 0 }}><strong>Tracked:</strong> {SKILLS.filter((k) => k.tracked).map((k) => k.name).join(", ")}</p>
        <p className="muted" style={{ margin: 0 }}>
          <strong>Coming later:</strong> {SKILLS.filter((k) => !k.tracked).map((k) => k.name).join(", ")}
        </p>
      </section>

      {now !== null ? (
        <>
          <Row label="Script · letters" t={s.letters} />
          <Row label="Vocabulary · words" t={s.words} />
        </>
      ) : (
        <p className="muted">Loading…</p>
      )}

      <div className="row">
        <Link className="btn primary" href="/practice">Practice letters</Link>
        <Link className="btn" href="/practice/words">Practice words</Link>
      </div>
    </div>
  );
}
