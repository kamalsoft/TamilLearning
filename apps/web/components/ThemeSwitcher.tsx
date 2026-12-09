"use client";

import { useProfile } from "@/components/ProfileProvider";
import type { ThemeChoice } from "@/lib/profile";

// The three learner personas. Each is a data-theme value; the choice persists in the profile.
const PERSONAS: { value: ThemeChoice; label: string; hint: string }[] = [
  { value: "explorer", label: "Explorer", hint: "Kids & beginners" },
  { value: "scholar", label: "Scholar", hint: "Students & intermediate" },
  { value: "architect", label: "Architect", hint: "Experts & professionals" },
];

// Full switcher (chips) on pages with room; compact (a select) in the top bar.
export function ThemeSwitcher({ compact = false }: { compact?: boolean }) {
  const { profile, update } = useProfile();
  if (compact) {
    return (
      <label className="theme-select">
        <span className="sr-only">Learning style</span>
        <select className="select" value={profile.theme} onChange={(e) => update({ theme: e.target.value as ThemeChoice })}>
          {PERSONAS.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
          {!PERSONAS.some((p) => p.value === profile.theme) && <option value={profile.theme}>Classic palette</option>}
        </select>
      </label>
    );
  }
  return (
    <div role="radiogroup" aria-label="Learning style" className="row">
      {PERSONAS.map((p) => (
        <button
          key={p.value}
          type="button"
          role="radio"
          aria-checked={profile.theme === p.value}
          className="chip"
          title={p.hint}
          onClick={() => update({ theme: p.value })}
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}
