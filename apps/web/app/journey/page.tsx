"use client";

import { useProfile } from "@/components/ProfileProvider";
import { JourneyMap } from "@/components/JourneyMap";
import { buildJourney } from "@/lib/journey";
import { PageHeader } from "@/components/PageTemplate";

export default function Journey() {
  const { profile } = useProfile();
  const nodes = buildJourney(profile.review);
  // Explorer gets the winding path; the other personas get the node graph.
  const layout = profile.theme === "explorer" ? "winding" : "graph";
  return (
    <div className="stack">
      <PageHeader eyebrow="Path" title="Your journey" lead="Finish each stage to unlock the next. Stages marked Coming later are not tracked yet." />
      <div className="card stack">
        {layout === "graph" && <p className="muted" style={{ margin: 0 }}>Swipe sideways to see every stage.</p>}
        <JourneyMap nodes={nodes} layout={layout} />
      </div>
    </div>
  );
}
