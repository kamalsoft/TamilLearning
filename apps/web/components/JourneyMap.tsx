import Link from "next/link";
import type { JourneyNode, NodeState } from "@/lib/journey";

const STATE_TEXT: Record<NodeState, string> = {
  completed: "Completed",
  active: "In progress",
  locked: "Locked",
  later: "Coming later",
};
const ICON: Record<NodeState, string> = { completed: "✅", active: "", locked: "🔒", later: "" };

// Winding path (Explorer) or a straight node graph (other personas). Positions are computed here;
// the look (glow, borders, line colour) comes from the theme tokens.
export function JourneyMap({ nodes, layout }: { nodes: JourneyNode[]; layout: "winding" | "graph" }) {
  const n = nodes.length;
  const winding = layout === "winding";
  const H = winding ? n * 104 : 170;
  const pos = nodes.map((_, i) =>
    winding
      ? { left: i % 2 === 0 ? 30 : 70, top: 44 + i * 104 }
      : { left: 8 + (i * 84) / (n - 1), top: 62 },
  );

  // Connectors in the same coordinate space (percent across, pixels down).
  const path = winding
    ? pos.slice(1).map((p, i) => {
        const a = pos[i];
        const midY = (a.top + p.top) / 2;
        return `M ${a.left} ${a.top} Q ${a.left > p.left ? a.left - 20 : a.left + 20} ${midY} ${p.left} ${p.top}`;
      }).join(" ")
    : "";

  const body = (
    <div className="journey" style={{ height: H, minWidth: winding ? undefined : 640 }}>
      <svg className="journey-lines" viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" aria-hidden="true">
        {winding ? (
          <path d={path} />
        ) : (
          pos.slice(1).map((p, i) => <line key={i} x1={pos[i].left} y1={pos[i].top} x2={p.left} y2={p.top} />)
        )}
      </svg>
      {nodes.map((node, i) => {
        const p = pos[i];
        const label = `${node.sub}: ${STATE_TEXT[node.state]}${node.total !== null ? `, ${node.done} of ${node.total}` : ""}`;
        const content = (
          <>
            <span className="jn-icon" aria-hidden="true">{ICON[node.state]}</span>
            <span className="jn-label" aria-hidden="true">
              {node.label}
              <span className="jn-sub">{node.total !== null ? `${node.done}/${node.total}` : node.sub}</span>
            </span>
          </>
        );
        const cls = `journey-node ${node.state}`;
        const style = { left: `${p.left}%`, top: p.top };
        return node.href && node.state !== "locked" ? (
          <Link key={node.id} href={node.href} className={cls} style={style} aria-label={label}>
            {content}
          </Link>
        ) : (
          <span key={node.id} className={cls} style={style} aria-label={label} role="img">
            {content}
          </span>
        );
      })}
    </div>
  );

  return winding ? body : <div className="journey-scroll">{body}</div>;
}
