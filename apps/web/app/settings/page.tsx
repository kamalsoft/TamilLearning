"use client";

import { useEffect, useRef, useState } from "react";
import { clearRecordings, countRecordings } from "@/lib/audio/recordings";
import { useProfile } from "@/components/ProfileProvider";
import { exportBackup, importBackup } from "@/lib/backup";
import { dayKey } from "@/lib/streak";
import type { AgeMode, Profile, Proficiency, ThemeChoice } from "@/lib/profile";
import { PageHeader } from "@/components/PageTemplate";

const THEMES: [ThemeChoice, string][] = [
  ["explorer", "Explorer"],
  ["scholar", "Scholar"],
  ["architect", "Architect"],
  ["system", "System"],
  ["royal-night", "Royal Night"],
  ["palm-leaf", "Palm Leaf"],
  ["temple-sunrise", "Temple Sunrise"],
  ["high-contrast", "High Contrast"],
];

export default function Settings() {
  const { profile, update, reset, replace } = useProfile();
  const [tab, setTab] = useState<"look" | "learner" | "chart" | "listening" | "data">("look");
  const fileRef = useRef<HTMLInputElement>(null);
  const [recordings, setRecordings] = useState<number | null>(null);
  useEffect(() => {
    countRecordings().then(setRecordings).catch(() => setRecordings(0));
  }, []);
  const clearAll = async () => {
    if (!confirm("Delete all your recordings in this browser?")) return;
    await clearRecordings();
    setRecordings(0);
  };
  const [pending, setPending] = useState<Profile | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const download = () => {
    const now = new Date();
    const blob = new Blob([exportBackup(profile, now)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tamizh-progress-${dayKey(now)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    const result = importBackup(await file.text());
    if (result.ok) {
      setPending(result.profile);
      setMessage(null);
    } else {
      setPending(null);
      setMessage(result.error);
    }
  };

  return (
    <div className="stack">
      <PageHeader eyebrow="Preferences" title="Settings" lead="Look, learner details, listening and your data. Everything stays in this browser." />

      <div className="tabs" role="tablist" aria-label="Settings sections">
        <button type="button" role="tab" id="settings-tab-look" aria-selected={tab === "look"} aria-controls="settings-panel-look" className="chip" onClick={() => setTab("look")}>Look</button>
        <button type="button" role="tab" id="settings-tab-learner" aria-selected={tab === "learner"} aria-controls="settings-panel-learner" className="chip" onClick={() => setTab("learner")}>Learner</button>
        <button type="button" role="tab" id="settings-tab-chart" aria-selected={tab === "chart"} aria-controls="settings-panel-chart" className="chip" onClick={() => setTab("chart")}>Combined chart</button>
        <button type="button" role="tab" id="settings-tab-listening" aria-selected={tab === "listening"} aria-controls="settings-panel-listening" className="chip" onClick={() => setTab("listening")}>Listening</button>
        <button type="button" role="tab" id="settings-tab-data" aria-selected={tab === "data"} aria-controls="settings-panel-data" className="chip" onClick={() => setTab("data")}>Data</button>
      </div>
      {tab === "look" && (
        <div role="tabpanel" id="settings-panel-look" aria-labelledby="settings-tab-look" className="stack">
        <section className="card stack">
          <h2>Theme</h2>
          <div className="persona-grid" role="radiogroup" aria-label="Learning style">
            {[["explorer", "Explorer", "Kids & beginners. Bright, playful and tactile."], ["scholar", "Scholar", "Students. Clean and focused."], ["architect", "Architect", "Experts. Dark, dense and uncluttered."]].map(([v, l, d]) => (
              <button key={v} type="button" role="radio" aria-checked={profile.theme === v} className="persona-card" onClick={() => update({ theme: v as ThemeChoice })}>
                <strong>{l}</strong>
                <span>{d}</span>
              </button>
            ))}
          </div>
          <details>
            <summary className="chip" style={{ width: "fit-content" }}>Classic palettes and System</summary>
            <div className="grid two" role="radiogroup" aria-label="Classic palettes" style={{ marginTop: 10 }}>
              {THEMES.filter(([v]) => !["explorer", "scholar", "architect"].includes(v)).map(([v, l]) => (
                <button key={v} type="button" role="radio" aria-checked={profile.theme === v} className="chip" onClick={() => update({ theme: v })}>{l}</button>
              ))}
            </div>
          </details>
          <div className="row" role="radiogroup" aria-label="Text size">
            {([["normal", "Normal"], ["large", "Large"], ["xlarge", "Extra large"]] as const).map(([v, l]) => (
              <button key={v} type="button" role="radio" aria-checked={profile.fontSize === v} className="chip" onClick={() => update({ fontSize: v })}>{l}</button>
            ))}
          </div>
        </section>
        </div>
      )}
      {tab === "learner" && (
        <div role="tabpanel" id="settings-panel-learner" aria-labelledby="settings-tab-learner" className="stack">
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
        </div>
      )}
      {tab === "chart" && (
        <div role="tabpanel" id="settings-panel-chart" aria-labelledby="settings-tab-chart" className="stack">
        <section className="card stack">
          <h2>Combined chart</h2>
          <p className="muted" style={{ margin: 0 }}>How the sweep runs on the combined chart. Press Play sweep on the chart to start it.</p>
          <p style={{ margin: 0 }}><strong>Animation</strong></p>
          <div className="grid two" role="radiogroup" aria-label="Chart animation">
            {([["auto", "Automatic"], ["manual", "Manual"]] as const).map(([v, l]) => (
              <button key={v} type="button" role="radio" aria-checked={profile.chartMode === v} className="chip" onClick={() => update({ chartMode: v })}>{l}</button>
            ))}
          </div>
          <p className="muted" style={{ margin: 0 }}>Automatic plays the sweep once when the chart opens. Manual only animates a letter when you tap it.</p>
          <p style={{ margin: 0 }}><strong>Pattern</strong></p>
          <div className="grid three" role="radiogroup" aria-label="Sweep pattern">
            {([["vertical", "Vertical"], ["horizontal", "Horizontal"], ["diagonal", "Diagonal →"]] as const).map(([v, l]) => (
              <button key={v} type="button" role="radio" aria-checked={profile.chartPattern === v} className="chip" onClick={() => update({ chartPattern: v })}>{l}</button>
            ))}
          </div>
          <p style={{ margin: 0 }}><strong>Speed</strong></p>
          <div className="grid three" role="radiogroup" aria-label="Sweep speed">
            {([[600, "Slow"], [400, "Normal"], [200, "Fast"]] as const).map(([v, l]) => (
              <button key={v} type="button" role="radio" aria-checked={profile.chartSpeed === v} className="chip" onClick={() => update({ chartSpeed: v })}>{l}</button>
            ))}
          </div>
          <button type="button" className="chip" aria-pressed={profile.chartSpeak} onClick={() => update({ chartSpeak: !profile.chartSpeak })} style={{ width: "fit-content" }}>
            Speak as it passes
          </button>
        </section>
        </div>
      )}
      {tab === "listening" && (
        <div role="tabpanel" id="settings-panel-listening" aria-labelledby="settings-tab-listening" className="stack">
        <section className="card stack">
          <h2>Listen to</h2>
          <p className="muted" style={{ margin: 0 }}>
            Choose the voice every listen button plays. My recordings uses your own recording of a word or letter, and
            the device voice where you have not recorded it yet.
          </p>
          <div className="grid two" role="radiogroup" aria-label="Listen to">
            {([["default", "Device voice"], ["recorded", "My recordings"]] as const).map(([v, l]) => (
              <button key={v} type="button" role="radio" aria-checked={profile.audioSource === v} className="chip" onClick={() => update({ audioSource: v })}>{l}</button>
            ))}
          </div>
          <p className="muted" style={{ margin: 0 }}>
            {recordings === null ? "Checking saved recordings…" : `${recordings} ${recordings === 1 ? "recording" : "recordings"} saved in this browser.`}
          </p>
          {recordings !== null && recordings > 0 && (
            <button type="button" className="btn danger" onClick={clearAll} style={{ width: "fit-content" }}>Delete all my recordings</button>
          )}
        </section>
        </div>
      )}
      {tab === "data" && (
        <div role="tabpanel" id="settings-panel-data" aria-labelledby="settings-tab-data" className="stack">
        <section className="card stack">
          <h2>Backup</h2>
          <p className="muted">Save your progress to a file, or restore it from one. Restoring replaces what is saved in this browser.</p>
          <div className="row">
            <button type="button" className="btn primary" onClick={download}>Export progress</button>
            <button type="button" className="btn" onClick={() => fileRef.current?.click()}>Import progress</button>
            <input ref={fileRef} type="file" accept="application/json,.json" className="sr-only" aria-label="Choose a TAMIZH backup file"
              onChange={(e) => { void onFile(e.target.files?.[0]); e.target.value = ""; }} />
          </div>
          {message && <p className="notice" role="alert">{message}</p>}
          {pending && (
            <div className="stack">
              <p>Restore this backup? Your current progress in this browser will be replaced.</p>
              <div className="row">
                <button type="button" className="btn primary" onClick={() => { replace(pending); setPending(null); setMessage("Progress restored."); }}>Restore</button>
                <button type="button" className="btn" onClick={() => setPending(null)}>Cancel</button>
              </div>
            </div>
          )}
        </section>

        <section className="card stack">
          <h2>Your data</h2>
          <p className="muted">Settings and saved words are stored only in this browser. They are not synced or backed up yet.</p>
          <button type="button" className="btn danger" onClick={() => { if (confirm("Clear all local TAMIZH data in this browser?")) reset(); }}>
            Clear local data
          </button>
        </section>
        </div>
      )}
    </div>
  );
}
