import { describe, expect, it } from "vitest";
import { heatmapColumns } from "./heatmap";
import { rankFor } from "./rank";

describe("heatmap", () => {
  it("draws 12 week columns of seven days, Sunday first, ending in today's week", () => {
    const cols = heatmapColumns([], "2026-12-09", 12); // 2026-12-09 is a Wednesday
    expect(cols).toHaveLength(12);
    expect(cols.every((c) => c.length === 7)).toBe(true);
    expect(cols[0][0].date).toBe("2026-09-20"); // Sunday, 11 weeks before this week
    expect(cols[11][3].date).toBe("2026-12-09"); // Wednesday = row 3
  });
  it("marks active days and flags days after today", () => {
    const cols = heatmapColumns(["2026-12-09", "2026-12-07"], "2026-12-09", 12);
    const all = cols.flat();
    expect(all.find((c) => c.date === "2026-12-09")?.active).toBe(true);
    expect(all.find((c) => c.date === "2026-12-07")?.active).toBe(true);
    expect(all.find((c) => c.date === "2026-12-10")?.future).toBe(true);
  });
});

describe("rank", () => {
  it("starts at Seedling and climbs with XP", () => {
    expect(rankFor(0).name).toBe("Seedling");
    expect(rankFor(99).name).toBe("Seedling");
    expect(rankFor(100).name).toBe("Sprout");
    expect(rankFor(1500).name).toBe("Master");
  });
  it("reports progress and XP left to the next rank", () => {
    const r = rankFor(200);
    expect(r.next).toBe("Learner");
    expect(r.toNext).toBe(100);
    expect(r.progress).toBeCloseTo(0.5);
    expect(rankFor(9999).next).toBeNull();
  });
});
