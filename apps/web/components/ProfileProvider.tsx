"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { DEFAULT_PROFILE, parseProfileJson, resolveTheme, STORAGE_KEY, type Profile } from "@/lib/profile";
import { setAudioSource } from "@/lib/audio/speech";

interface Ctx {
  profile: Profile;
  update: (patch: Partial<Profile>) => void;
  reset: () => void;
  replace: (next: Profile) => void;
}

const ProfileContext = createContext<Ctx | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
  // Start from defaults so server and first client render match; load saved values after mount.
  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE);

  useEffect(() => {
    let raw: string | null = null;
    try { raw = localStorage.getItem(STORAGE_KEY); } catch { /* storage blocked: use defaults */ }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydration-safe: read storage after mount
    setProfile(parseProfileJson(raw));
  }, []);

  useEffect(() => {
    setAudioSource(profile.audioSource);
  }, [profile.audioSource]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const html = document.documentElement;
      html.dataset.theme = resolveTheme(profile.theme, mq.matches);
      html.dataset.mode = profile.ageMode;
      html.dataset.font = profile.fontSize;
      html.dataset.layout = profile.layout;
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [profile.theme, profile.ageMode, profile.fontSize, profile.layout]);

  const persist = (p: Profile) => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); } catch { /* not persisted; in-memory only */ }
  };

  const update = useCallback((patch: Partial<Profile>) => {
    setProfile((prev) => {
      const next = { ...prev, ...patch };
      persist(next);
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
    setProfile(DEFAULT_PROFILE);
  }, []);

  const replace = useCallback((next: Profile) => {
    persist(next);
    setProfile(next);
  }, []);

  return <ProfileContext.Provider value={{ profile, update, reset, replace }}>{children}</ProfileContext.Provider>;
}

export function useProfile(): Ctx {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error("useProfile must be used inside ProfileProvider");
  return ctx;
}
