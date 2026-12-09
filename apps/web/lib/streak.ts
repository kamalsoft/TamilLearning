// Streak = consecutive local days with at least one answered item.
// If today has no activity yet, the streak still counts through yesterday.

export function dayKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// Adds whole days to a YYYY-MM-DD key (local calendar arithmetic).
export const addDays = (key: string, delta: number): string => {
  const [y, m, d] = key.split("-").map(Number);
  return dayKey(new Date(y, m - 1, d + delta));
};

export function addActiveDay(days: string[], key: string): string[] {
  return days.includes(key) ? days : [...days, key].sort();
}

export function currentStreak(days: string[], today: string): number {
  const set = new Set(days);
  let cursor = set.has(today) ? today : addDays(today, -1);
  let count = 0;
  while (set.has(cursor)) {
    count++;
    cursor = addDays(cursor, -1);
  }
  return count;
}
