"use client";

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

export default function Onboarding() {
  const router = useRouter();
  const { profile, update } = useProfile();
  const isChild = profile.ageMode === "little" || profile.ageMode === "kids";
  const language = UI_LANGUAGES.find((l) => l.code === profile.language) ?? UI_LANGUAGES[0];

  const finish = () => {
    update({ onboarded: true });
    router.push("/home");
  };

  return (
    <main className="setup">
      <header className="setup-head">
        <h1>Set up your learning</h1>
        <p className="muted">You can change any of this later in Settings.</p>
      </header>

      <div className="setup-grid">
        <section className="setup-block setup-wide" aria-labelledby="setup-who">
          <h2 id="setup-who">Who is learning?</h2>
          <div className="setup-age">
            {AGE.map(([v, label, ages]) => (
              <button key={v} type="button" className="setup-choice" aria-pressed={profile.ageMode === v} onClick={() => update({ ageMode: v })}>
                <Image src={MASCOT[v]} alt="" width={40} height={40} className="art" />
                <span><strong>{label}</strong><span className="muted"> {ages}</span></span>
              </button>
            ))}
          </div>
        </section>

        <section className="setup-block" aria-labelledby="setup-level">
          <h2 id="setup-level">Your Tamil level</h2>
          <div className="setup-chips">
            {PROF.map(([v, label]) => (
              <button key={v} type="button" className="chip" aria-pressed={profile.proficiency === v} onClick={() => update({ proficiency: v })}>{label}</button>
            ))}
          </div>
        </section>

        <section className="setup-block" aria-labelledby="setup-goal">
          <h2 id="setup-goal">Learning goal</h2>
          <div className="setup-chips">
            {GOALS.map(([v, label]) => (
              <button key={v} type="button" className="chip" aria-pressed={profile.goal === v} onClick={() => update({ goal: v })}>{label}</button>
            ))}
          </div>
        </section>
      </div>

      <p className="muted setup-lang">Interface language: {language.label}. More languages will be added once translated.</p>

      {isChild && (
        <p className="notice">
          Child profiles are private by default. A parent or guardian should set this up. The guardian consent flow is not built yet.
        </p>
      )}

      <div className="setup-foot">
        <button type="button" className="btn primary" onClick={finish}>Finish setup</button>
      </div>
    </main>
  );
}
