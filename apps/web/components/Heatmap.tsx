import { heatmapColumns } from "@/lib/heatmap";

// Activity grid: one column per week, one row per weekday. Shape only; no numbers beyond the summary.
export function Heatmap({ activeDays, today, weeks = 12 }: { activeDays: string[]; today: string; weeks?: number }) {
  const cols = heatmapColumns(activeDays, today, weeks);
  const count = cols.flat().filter((c) => c.active).length;
  return (
    <div className="heatmap" role="img" aria-label={`${count} active ${count === 1 ? "day" : "days"} in the last ${weeks} weeks`}>
      {cols.map((col, w) =>
        col.map((cell) => (
          <span
            key={cell.date}
            className={`hm-cell${cell.active ? " on" : ""}${cell.future ? " future" : ""}`}
            title={cell.date}
            style={{ gridColumn: w + 1 }}
          />
        )),
      )}
    </div>
  );
}
