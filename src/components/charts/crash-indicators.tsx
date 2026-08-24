import { crashIndicators } from "@/data/scenario-charts";

// C8 — the three credit-market canaries: IG spread (bps, red), datacenter
// REIT index (blue, 100 = 2025-01), used-GPU spot price ($/hr, orange).
// Three stacked panels on a shared x-axis. `variant: "intro"` shows the first
// 7 points (through the Aug 2026 peak); "full" shows all 9.

const W = 720;
const H = 360;
const M = { l: 52, r: 24, t: 12, b: 32 };

const panels = [
  { key: "igSpread" as const, label: "IG credit spread (bps)", max: 700, color: "#DC2626", fmt: (v: number) => v.toFixed(0) },
  { key: "reit" as const, label: "Datacenter REIT index (2025 = 100)", max: 130, color: "#2563EB", fmt: (v: number) => v.toFixed(0) },
  { key: "gpu" as const, label: "Used-GPU spot ($/hr)", max: 3.5, color: "#D97706", fmt: (v: number) => v.toFixed(2) },
];

export default function CrashIndicators({ variant }: { variant?: "intro" | "full" }) {
  const n = variant === "intro" ? 7 : 9;
  const pts = crashIndicators.points.slice(0, n);
  const labels = pts.map((p) => p.q);
  const panelH = (H - M.t - M.b) / panels.length;

  const panelY = (pi: number) => M.t + pi * panelH + 18;
  const xFor = (i: number) => M.l + (i / (pts.length - 1)) * (W - M.l - M.r);
  const yFor = (pi: number, v: number) => panelY(pi) + panelH - 14 - (v / panels[pi].max) * (panelH - 24);
  const line = (pi: number, vals: number[]) =>
    vals.map((v, i) => `${i === 0 ? "M" : "L"}${xFor(i).toFixed(1)},${yFor(pi, v).toFixed(1)}`).join(" ");

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full"
      role="img"
      aria-label="Three credit-market indicators: investment-grade spread, datacenter REIT index, and used GPU price, leading into the 2027 branch."
    >
      {panels.map((p, pi) => (
        <g key={p.key}>
          <text x={M.l} y={panelY(pi) - 4} fontSize="11" fontWeight="600" fill="#1A1A18">
            {p.label}
          </text>
          <text x={W - M.r} y={panelY(pi) - 4} textAnchor="end" fontSize="10" fill="#6B6860" className="tabnum">
            max {p.max}
          </text>
          <line
            x1={M.l}
            x2={W - M.r}
            y1={panelY(pi) + panelH - 14}
            y2={panelY(pi) + panelH - 14}
            stroke="#E5E2DA"
            strokeWidth="1"
          />
          <path d={line(pi, pts.map((v) => v[p.key]))} fill="none" stroke={p.color} strokeWidth="2" />
          {pts.map((v, i) => (
            <circle key={i} cx={xFor(i)} cy={yFor(pi, v[p.key])} r="2.5" fill={p.color} />
          ))}
          <text
            x={xFor(pts.length - 1)}
            y={yFor(pi, pts[pts.length - 1][p.key]) - 8}
            textAnchor="end"
            fontSize="11"
            fontWeight="700"
            fill={p.color}
            className="tabnum"
          >
            {p.fmt(pts[pts.length - 1][p.key])}
          </text>
        </g>
      ))}
      {labels.map((q, i) =>
        i % 2 === 0 ? (
          <text
            key={q}
            x={xFor(i)}
            y={H - M.b + 20}
            textAnchor="middle"
            fontSize="10"
            fill="#6B6860"
            className="tabnum"
          >
            {q}
          </text>
        ) : null
      )}
    </svg>
  );
}
