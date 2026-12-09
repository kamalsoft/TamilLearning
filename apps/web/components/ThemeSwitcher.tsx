"use client";

import { useProfile } from "@/components/ProfileProvider";
import type { ThemeChoice } from "@/lib/profile";

// The three learner personas. Each is a data-theme value; the choice persists in the profile.
const PERSONAS: { value: ThemeChoice; label: string; hint: string }[] = [
  { value: "explorer", label: "Explorer", hint: "Kids & beginners" },
  { value: "scholar", label: "Scholar", hint: "Students & intermediate" },
  { value: "architect", label: "Architect", hint: "Experts & professionals" },
];

export function ThemeSwitcher() {
  const { profile, update } = useProfile();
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
