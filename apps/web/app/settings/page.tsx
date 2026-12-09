"use client";

import { useProfile } from "@/components/ProfileProvider";
import type { AgeMode, Proficiency, ThemeChoice } from "@/lib/profile";

const THEMES: [ThemeChoice, string][] = [
  ["system", "System"],
  ["royal-night", "Royal Night"],
  ["palm-leaf", "Palm Leaf"],
  ["temple-sunrise", "Temple Sunrise"],
  ["high-contrast", "High Contrast"],
];

export default function Settings() {
  const { profile, update, reset } = useProfile();

  return (
    <div className="stack">
      <h1>Settings</h1>

      <section className="card stack">
        <h2>Theme</h2>
        <div className="row" role="radiogroup" aria-label="Theme">
          {THEMES.map(([v, l]) => (
            <button key={v} type="button" role="radio" aria-checked={profile.theme === v} className="chip" onClick={() => update({ theme: v })}>{l}</button>
          ))}
        </div>
        <label className="chip" style={{ width: "fit-content" }}>
          <input type="checkbox" checked={profile.largeText} onChange={(e) => update({ largeText: e.target.checked })} /> Larger text
        </label>
      </section>

      <section className="card stack">
        <h2>Learner</h2>
        <label>Age mode
          <select className="select" value={profile.ageMode} onChange={(e) => update({ ageMode: e.target.value as AgeMode })}>
            <option value="little">Little Learners (3–6)</option>
            <option value="kids">Kids (7–12)</option>
            <option value="teens">Teens (13–17)</option>
            <option value="adults">Adults (18+)</option>
            <option value="family">Family</option>
          </select>
        </label>
        <label>Proficiency
          <select className="select" value={profile.proficiency} onChange={(e) => update({ proficiency: e.target.value as Proficiency })}>
            <option value="new">New to Tamil</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
            <option value="expert">Expert / Scholar</option>
          </select>
        </label>
      </section>

      <section className="card stack">
        <h2>Your data</h2>
        <p className="muted">Settings and saved words are stored only in this browser. They are not synced or backed up yet.</p>
        <button type="button" className="btn" onClick={() => { if (confirm("Clear all local TAMIZH data in this browser?")) reset(); }}>
          Clear local data
        </button>
      </section>
    </div>
  );
}
