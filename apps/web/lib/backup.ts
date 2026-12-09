// Progress backup: a user-initiated JSON file. Import validates before replacing anything.
import { parseProfile, type Profile } from "./profile";

export const BACKUP_FORMAT = "tamizh-progress";
export const BACKUP_VERSION = 1;

export function exportBackup(profile: Profile, exportedAt: Date): string {
  return JSON.stringify(
    { format: BACKUP_FORMAT, version: BACKUP_VERSION, exportedAt: exportedAt.toISOString(), profile },
    null,
    2,
  );
}

export type ImportResult = { ok: true; profile: Profile } | { ok: false; error: string };

export function importBackup(text: string): ImportResult {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return { ok: false, error: "This file is not valid JSON." };
  }
  if (!data || typeof data !== "object") return { ok: false, error: "This file is not a TAMIZH backup." };
  const o = data as Record<string, unknown>;
  if (o.format !== BACKUP_FORMAT) return { ok: false, error: "This file is not a TAMIZH backup." };
  if (o.version !== BACKUP_VERSION) return { ok: false, error: `Unsupported backup version: ${String(o.version)}.` };
  if (!o.profile || typeof o.profile !== "object") return { ok: false, error: "The backup has no progress data." };
  // parseProfile drops anything it does not recognise, so the result is always well-formed.
  return { ok: true, profile: parseProfile(o.profile) };
}
