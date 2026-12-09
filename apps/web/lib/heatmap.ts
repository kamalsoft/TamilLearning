import { addDays } from "./streak";

export interface Cell {
  date: string; // YYYY-MM-DD
  active: boolean;
  future: boolean; // after today: not drawn as active
}

// GitHub-style grid: one column per week (Sunday first), seven rows, ending with today's week.
export function heatmapColumns(activeDays: string[], today: string, weeks = 12): Cell[][] {
  const active = new Set(activeDays);
  const [y, m, d] = today.split("-").map(Number);
  const weekday = new Date(y, m - 1, d).getDay();
  const start = addDays(today, -(weeks - 1) * 7 - weekday);
  const columns: Cell[][] = [];
  for (let w = 0; w < weeks; w++) {
    const col: Cell[] = [];
    for (let r = 0; r < 7; r++) {
      const date = addDays(start, w * 7 + r);
      col.push({ date, active: active.has(date), future: date > today });
    }
    columns.push(col);
  }
  return columns;
}
