"use client";

import { useEffect, useRef, useState } from "react";
import { clearRecordings, countRecordings } from "@/lib/audio/recordings";
import { useProfile } from "@/components/ProfileProvider";
import { exportBackup, importBackup } from "@/lib/backup";
import { dayKey } from "@/lib/streak";
import type { AgeMode, Layout, Profile, Proficiency, ThemeChoice } from "@/lib/profile";
import { PageHeader } from "@/components/PageTemplate";

// Each theme gets a plain name and one line that says who it suits.
const THEME_OPTIONS: [ThemeChoice, string, string][] = [
  ["sky", "Sky Blue", "Bright and calm. The default."],
  ["explorer", "Explorer", "Bold colours and chunky shapes for young learners."],
  ["scholar", "Scholar", "Clean and focused for study."],
  ["architect", "Architect", "Dark and dense for experts."],
  ["palm-leaf", "Palm Leaf", "Warm ivory, easy on the eyes for reading."],
  ["royal-night", "Royal Night", "Dark indigo with gold."],
  ["temple-sunrise", "Temple Sunrise", "Cream and terracotta."],
  ["high-contrast", "High contrast", "The strongest contrast, with fewer effects."],
  ["system", "Match my device", "Light or dark, as your device is set."],
];
const LAYOUT_OPTIONS: [Layout, string, string][] = [
  ["classic", "Classic", "Two columns where they help: a list beside the details."],
  ["focus", "Focus", "One column with larger text and cards. Good for practice."],
  ["compact", "Compact", "More on screen, with smaller cards."],
];
const AGE_LABELS: Record<AgeMode, string> = {
  little: "Little learners (3–6)",
  kids: "Kids (7–12)",
  teens: "Teens (13–17)",
  adults: "Adults (18+)",
  family: "Family",
};
const SECTIONS = ["look", "learner", "listening", "chart", "data"] as const;
type SectionId = (typeof SECTIONS)[number];

// Short status for each tile, so people can see their current choices without opening it.
function summaryFor(id: SectionId, p: Profile): string {
  switch (id) {
    case "look":
      return `${THEME_OPTIONS.find(([v]) => v === p.theme)?.[1] ?? "Sky Blue"} · ${LAYOUT_OPTIONS.find(([v]) => v === p.layout)?.[1] ?? "Classic"} layout`;
    case "learner":
      return AGE_LABELS[p.ageMode];
    case "listening":
      return p.audioSource === "recorded" ? "Playing my recordings" : "Playing the device voice";
    case "chart":
      return `${p.chartMode === "auto" ? "Automatic" : "Manual"} animation`;
    case "data":
      return "Save, restore or clear your progress";
  }
}

export default function Settings() {
  const { profile, update, reset, replace } = useProfile();
  const [section, setSection] = useState<SectionId | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [recordings, setRecordings] = useState<number | null>(null);
  const [pending, setPending] = useState<Profile | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    countRecordings().then(setRecordings).catch(() => setRecordings(0));
  }, []);

  const clearAll = async () => {
    if (!confirm("Delete all your recordings in this browser?")) return;
    await clearRecordings();
    setRecordings(0);
  };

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

  const title = (id: SectionId) => ({ look: "Look & feel", learner: "About me", listening: "Sound", chart: "Letter chart", data: "My data" })[id];

  // Hub: five large tiles. Opening one shows only that section.
  if (section === null) {
    return (
      <div className="stack">
        <PageHeader eyebrow="Preferences" title="Settings" lead="Change how TAMIZH looks and sounds. Everything is saved in this browser." />
        <div className="settings-hub">
          {SECTIONS.map((id) => (
            <button key={id} type="button" className="settings-tile" onClick={() => setSection(id)}>
              <strong>{title(id)}</strong>
              <span className="muted">{summaryFor(id, profile)}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="stack">
      <div className="settings-head">
        <button type="button" className="btn" onClick={() => setSection(null)}>← All settings</button>
        <h1>{title(section)}</h1>
      </div>

      {section === "look" && (
        <>
          <section className="card stack" aria-labelledby="theme-title">
            <h2 id="theme-title">Colours</h2>
            <p className="muted" style={{ margin: 0 }}>Pick the colour set. You can change it any time.</p>
            <div className="persona-grid" role="radiogroup" aria-label="Colours">
              {THEME_OPTIONS.map(([v, l, d]) => (
                <button key={v} type="button" role="radio" aria-checked={profile.theme === v} className="persona-card" onClick={() => update({ theme: v })}>
                  <strong>{l}</strong>
                  <span>{d}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="card stack" aria-labelledby="text-title">
            <h2 id="text-title">Text size</h2>
            <div className="row" role="radiogroup" aria-label="Text size">
              {([["normal", "Normal"], ["large", "Large"], ["xlarge", "Extra large"]] as const).map(([v, l]) => (
                <button key={v} type="button" role="radio" aria-checked={profile.fontSize === v} className="chip" onClick={() => update({ fontSize: v })}>{l}</button>
              ))}
            </div>
          </section>

          <section className="card stack" aria-labelledby="layout-title">
            <h2 id="layout-title">Page layout</h2>
            <p className="muted" style={{ margin: 0 }}>How every page is arranged.</p>
            <div className="persona-grid" role="radiogroup" aria-label="Page layout">
              {LAYOUT_OPTIONS.map(([v, l, d]) => (
                <button key={v} type="button" role="radio" aria-checked={profile.layout === v} className="persona-card" onClick={() => update({ layout: v })}>
                  <strong>{l}</strong>
                  <span>{d}</span>
                </button>
              ))}
            </div>
          </section>
        </>
      )}

      {section === "learner" && (
        <section className="card stack">
          <label>Age group
            <select className="select" value={profile.ageMode} onChange={(e) => update({ ageMode: e.target.value as AgeMode })}>
              {(Object.keys(AGE_LABELS) as AgeMode[]).map((v) => <option key={v} value={v}>{AGE_LABELS[v]}</option>)}
            </select>
          </label>
          <p className="muted" style={{ margin: 0 }}>Younger learners get bigger buttons and simpler screens.</p>
          <label>How much Tamil do you know?
            <select className="select" value={profile.proficiency} onChange={(e) => update({ proficiency: e.target.value as Proficiency })}>
              <option value="new">Nothing yet</option>
              <option value="beginner">A little</option>
              <option value="intermediate">Quite a lot</option>
              <option value="advanced">Advanced</option>
              <option value="expert">Expert or scholar</option>
            </select>
          </label>
        </section>
      )}

      {section === "listening" && (
        <section className="card stack">
          <h2>Listen with</h2>
          <p className="muted" style={{ margin: 0 }}>
            Every Listen button uses this voice. My recordings plays your own recording where you have one, and the device voice where you do not.
          </p>
          <div className="grid two" role="radiogroup" aria-label="Listen with">
            {([["default", "Device voice"], ["recorded", "My recordings"]] as const).map(([v, l]) => (
              <button key={v} type="button" role="radio" aria-checked={profile.audioSource === v} className="chip" onClick={() => update({ audioSource: v })}>{l}</button>
            ))}
          </div>
          <p className="muted" style={{ margin: 0 }}>
            {recordings === null ? "Checking saved recordings…" : `${recordings} ${recordings === 1 ? "recording" : "recordings"} saved in this browser.`}
          </p>
          {recordings !== null && recordings > 0 && (
            <button type="button" className="btn danger" onClick={clearAll} style={{ width: "fit-content" }}>Delete my recordings</button>
          )}
        </section>
      )}

      {section === "chart" && (
        <section className="card stack">
          <p className="muted" style={{ margin: 0 }}>How the sweep moves across the letter chart. Press Play sweep on the chart to start it.</p>
          <h2>Animation</h2>
          <div className="grid two" role="radiogroup" aria-label="Chart animation">
            {([["auto", "Automatic"], ["manual", "Manual"]] as const).map(([v, l]) => (
              <button key={v} type="button" role="radio" aria-checked={profile.chartMode === v} className="chip" onClick={() => update({ chartMode: v })}>{l}</button>
            ))}
          </div>
          <p className="muted" style={{ margin: 0 }}>Automatic plays the sweep once when the chart opens. Manual animates a letter only when you tap it.</p>
          <h2>Direction</h2>
          <div className="grid three" role="radiogroup" aria-label="Sweep direction">
            {([["vertical", "Down"], ["horizontal", "Across"], ["diagonal", "Diagonal →"]] as const).map(([v, l]) => (
              <button key={v} type="button" role="radio" aria-checked={profile.chartPattern === v} className="chip" onClick={() => update({ chartPattern: v })}>{l}</button>
            ))}
          </div>
          <h2>Speed</h2>
          <div className="grid three" role="radiogroup" aria-label="Sweep speed">
            {([[600, "Slow"], [400, "Normal"], [200, "Fast"]] as const).map(([v, l]) => (
              <button key={v} type="button" role="radio" aria-checked={profile.chartSpeed === v} className="chip" onClick={() => update({ chartSpeed: v })}>{l}</button>
            ))}
          </div>
          <button type="button" className="chip" aria-pressed={profile.chartSpeak} onClick={() => update({ chartSpeak: !profile.chartSpeak })} style={{ width: "fit-content" }}>
            Say each letter as it passes
          </button>
        </section>
      )}

      {section === "data" && (
        <>
          <section className="card stack">
            <h2>Save a copy</h2>
            <p className="muted" style={{ margin: 0 }}>Save your progress to a file, or restore it from one. Restoring replaces what is saved in this browser.</p>
            <div className="row">
              <button type="button" className="btn primary" onClick={download}>Save my progress</button>
              <button type="button" className="btn" onClick={() => fileRef.current?.click()}>Restore from a file</button>
              <input ref={fileRef} type="file" accept="application/json,.json" className="sr-only" aria-label="Choose a TAMIZH backup file"
                onChange={(e) => { void onFile(e.target.files?.[0]); e.target.value = ""; }} />
            </div>
            {message && <p className="notice" role="alert">{message}</p>}
            {pending && (
              <div className="stack">
                <p>Restore this copy? Your current progress in this browser will be replaced.</p>
                <div className="row">
                  <button type="button" className="btn primary" onClick={() => { replace(pending); setPending(null); setMessage("Progress restored."); }}>Restore</button>
                  <button type="button" className="btn" onClick={() => setPending(null)}>Cancel</button>
                </div>
              </div>
            )}
          </section>

          <section className="card stack" aria-labelledby="danger-title">
            <h2 id="danger-title">Start again</h2>
            <p className="muted" style={{ margin: 0 }}>Settings and saved words are stored only in this browser. They are not synced yet. Clearing removes everything here.</p>
            <button type="button" className="btn danger" style={{ width: "fit-content" }} onClick={() => { if (confirm("Clear all TAMIZH data in this browser?")) reset(); }}>
              Clear all data
            </button>
          </section>
        </>
      )}
    </div>
  );
}
