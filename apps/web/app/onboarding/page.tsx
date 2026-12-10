"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ART } from "@/lib/art";
import { useProfile } from "@/components/ProfileProvider";
import { UI_LANGUAGES, type AgeMode, type Goal, type Proficiency } from "@/lib/profile";

const AGE: [AgeMode, string, string][] = [
  ["little", "Little Learners", "3–6"],
  ["kids", "Kids", "7–12"],
  ["teens", "Teens", "13–17"],
  ["adults", "Adults", "18+"],
  ["family", "Family", "Mixed"],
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
const STEP_TITLES = ["Who is learning?", "Your Tamil level", "Learning goal", "Ready to start"];

// One question per step. The last step confirms the choices and finishes setup.
export default function Onboarding() {
  const router = useRouter();
  const { profile, update } = useProfile();
  const [step, setStep] = useState(0);
  const isChild = profile.ageMode === "little" || profile.ageMode === "kids";
  const language = UI_LANGUAGES.find((l) => l.code === profile.language) ?? UI_LANGUAGES[0];
  const last = STEP_TITLES.length - 1;

  const finish = () => {
    update({ onboarded: true });
    router.push("/home");
  };

  return (
    <main className="setup-steps">
      <header className="setup-head">
        <h1>Set up your learning</h1>
        <p className="muted">You can change any of this later in Settings.</p>
        <ol className="step-dots" aria-label={`Step ${step + 1} of ${last + 1}`}>
          {STEP_TITLES.map((t, i) => (
            <li key={t} aria-current={i === step ? "step" : undefined} className={i <= step ? "on" : undefined} />
          ))}
        </ol>
        <p className="muted">Step {step + 1} of {last + 1}</p>
      </header>

      <section className="setup-card" aria-labelledby="setup-question">
        <h2 id="setup-question">{STEP_TITLES[step]}</h2>

        {step === 0 && (
          <div className="setup-age">
            {AGE.map(([v, label, ages]) => (
              <button key={v} type="button" className="setup-choice" aria-pressed={profile.ageMode === v} onClick={() => update({ ageMode: v })}>
                <Image src={MASCOT[v]} alt="" width={48} height={48} className="art" />
                <span><strong>{label}</strong><span className="muted"> {ages}</span></span>
              </button>
            ))}
          </div>
        )}

        {step === 1 && (
          <div className="setup-chips">
            {PROF.map(([v, label]) => (
              <button key={v} type="button" className="chip" aria-pressed={profile.proficiency === v} onClick={() => update({ proficiency: v })}>{label}</button>
            ))}
          </div>
        )}

        {step === 2 && (
          <div className="setup-chips">
            {GOALS.map(([v, label]) => (
              <button key={v} type="button" className="chip" aria-pressed={profile.goal === v} onClick={() => update({ goal: v })}>{label}</button>
            ))}
          </div>
        )}

        {step === last && (
          <div className="setup-summary">
            <p><strong>Learner:</strong> {AGE.find(([v]) => v === profile.ageMode)?.[1]}</p>
            <p><strong>Level:</strong> {PROF.find(([v]) => v === profile.proficiency)?.[1]}</p>
            <p><strong>Goal:</strong> {GOALS.find(([v]) => v === profile.goal)?.[1]}</p>
            <p className="muted">Interface language: {language.label}. More languages will be added once translated.</p>
            {isChild && (
              <p className="notice">
                Child profiles are private by default. A parent or guardian should set this up. The guardian consent flow is not built yet.
              </p>
            )}
          </div>
        )}
      </section>

      <div className="setup-nav">
        <button type="button" className="btn" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>Back</button>
        {step < last ? (
          <button type="button" className="btn primary" onClick={() => setStep((s) => Math.min(last, s + 1))}>Next</button>
        ) : (
          <button type="button" className="btn primary" onClick={finish}>Finish setup</button>
        )}
      </div>
    </main>
  );
}
