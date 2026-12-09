"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { ART } from "@/lib/art";
import { useProfile } from "@/components/ProfileProvider";
import { UI_LANGUAGES, type AgeMode, type Goal, type Proficiency, type UiLanguage } from "@/lib/profile";
import { PageHeader } from "@/components/PageTemplate";

const AGE: [AgeMode, string, string][] = [
  ["little", "Little Learners", "3–6 · large buttons, audio-first"],
  ["kids", "Kids", "7–12 · guided lessons and mini-games"],
  ["teens", "Teens", "13–17 · goals, practical vocabulary"],
  ["adults", "Adults", "18+ · goal-led, flexible practice"],
  ["family", "Family", "Mixed · parent/guardian-managed"],
];
const MASCOT: Record<AgeMode, string> = {
  little: ART.mascot.child,
  kids: ART.mascot.child,
  teens: ART.mascot.teen,
  adults: ART.mascot.adult,
  family: ART.mascot.adult,
};
const PROF: [Proficiency, string][] = [
  ["new", "New to Tamil"],
  ["beginner", "Beginner"],
  ["intermediate", "Intermediate"],
  ["advanced", "Advanced"],
  ["expert", "Expert / Scholar"],
];
const GOALS: [Goal, string][] = [
  ["read", "Read"], ["speak", "Speak"], ["write", "Write"], ["heritage", "Family & heritage"],
  ["travel", "Travel"], ["school", "School"], ["literature", "Literature"], ["explore", "Explore"],
];

export default function Onboarding() {
  const router = useRouter();
  const { profile, update } = useProfile();
  const isChild = profile.ageMode === "little" || profile.ageMode === "kids";

  const finish = () => {
    update({ onboarded: true });
    router.push("/home");
  };

  return (
    <main className="main stack">
      <div className="banner" style={{ backgroundImage: `url(${ART.heroSunrise})` }} aria-hidden="true" />
      <PageHeader eyebrow="Start" title="Set up your learning" lead="You can change any of this later in Settings. Your progress is kept." />

      <fieldset className="card stack" style={{ border: "1px solid var(--border)" }}>
        <legend><strong>Interface language</strong></legend>
        {UI_LANGUAGES.map((l) => (
          <label key={l.code} className="radio-option">
            <input type="radio" name="lang" value={l.code} checked={profile.language === l.code} onChange={() => update({ language: l.code as UiLanguage })} />
            <span>{l.label}</span>
          </label>
        ))}
        <p className="muted" style={{ margin: 0, fontSize: "0.85rem" }}>More interface languages will be added once translated.</p>
      </fieldset>

      <fieldset className="card stack" style={{ border: "1px solid var(--border)" }}>
        <legend><strong>Who is learning?</strong></legend>
        <div className="age-grid">
        {AGE.map(([v, label, hint]) => (
          <label key={v} className="radio-option">
            <input type="radio" name="age" value={v} checked={profile.ageMode === v} onChange={() => update({ ageMode: v })} />
            <Image src={MASCOT[v]} alt="" width={48} height={48} className="art" />
            <span><strong>{label}</strong><br /><span className="muted">{hint}</span></span>
          </label>
        ))}
        </div>
      </fieldset>

      <fieldset className="card stack" style={{ border: "1px solid var(--border)" }}>
        <legend><strong>Your Tamil level</strong></legend>
        {PROF.map(([v, label]) => (
          <label key={v} className="radio-option">
            <input type="radio" name="prof" value={v} checked={profile.proficiency === v} onChange={() => update({ proficiency: v })} />
            <span>{label}</span>
          </label>
        ))}
      </fieldset>

      <fieldset className="card" style={{ border: "1px solid var(--border)" }}>
        <legend><strong>Learning goal</strong></legend>
        <div className="row">
          {GOALS.map(([v, label]) => (
            <button key={v} type="button" className="chip" aria-pressed={profile.goal === v} onClick={() => update({ goal: v })}>
              {label}
            </button>
          ))}
        </div>
      </fieldset>

      {isChild && (
        <p className="notice">
          Child profiles are private by default. A parent or guardian should set this up.
          The guardian consent flow is not built yet.
        </p>
      )}

      <div className="sticky-cta row" style={{ justifyContent: "flex-end" }}>
        <button type="button" className="btn primary" onClick={finish}>Finish setup</button>
      </div>
    </main>
  );
}
