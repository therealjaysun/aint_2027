import { capexScissors } from "@/data/scenario-charts";

// C6 — capex vs revenue ("the scissors"). `variant: "intro"` shows the
// 2024→late-2025 slice; "full" shows the whole 13-quarter run through the branch.

const W = 720;
const H = 300;
const M = { l: 52, r: 24, t: 36, b: 40 };

const Y_MAX = 3.0;

export default function CapexScissors({ variant }: { variant?: "intro" | "full" }) {
  const n = variant === "intro" ? 8 : 13;
  const pts = capexScissors.points.slice(0, n);
  const labels = pts.map((p) => p.q);
  const capex = pts.map((p) => p.capex);
  const revenue = pts.map((p) => p.revenue);

  const xFor = (i: number) => M.l + (i / (labels.length - 1)) * (W - M.l - M.r);
  const yFor = (v: number) => H - M.b - (v / Y_MAX) * (H - M.t - M.b);
  const line = (vals: number[]) =>
    vals.map((v, i) => `${i === 0 ? "M" : "L"}${xFor(i).toFixed(1)},${yFor(v).toFixed(1)}`).join(" ");
  const ticks = [0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full"
      role="img"
      aria-label="Capex versus revenue in trillions of dollars, 2024 through the April 2027 branch."
    >
      <g>
        <rect x={M.l} y={M.t - 26} width="11" height="3" fill="#DC2626" />
        <text x={M.l + 16} y={M.t - 20} fontSize="12" fill="#1A1A18">
          Capex ($T)
        </text>
        <rect x={M.l + 110} y={M.t - 26} width="11" height="3" fill="#6B6860" />
        <text x={M.l + 126} y={M.t - 20} fontSize="12" fill="#1A1A18">
          Revenue ($T)
        </text>
      </g>

      {ticks.map((v) => (
        <g key={v}>
          <line x1={M.l} x2={W - M.r} y1={yFor(v)} y2={yFor(v)} stroke="#E5E2DA" strokeWidth="1" />
          <text x={M.l - 8} y={yFor(v) + 4} textAnchor="end" fontSize="11" fill="#6B6860" className="tabnum">
            {v.toFixed(1)}
          </text>
        </g>
      ))}
      <line x1={M.l} x2={W - M.r} y1={yFor(0)} y2={yFor(0)} stroke="#6B6860" strokeWidth="1" />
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

      <path d={line(revenue)} fill="none" stroke="#6B6860" strokeWidth="2" />
      <path d={line(capex)} fill="none" stroke="#DC2626" strokeWidth="2" />
      {capex.map((v, i) => (
        <circle key={`c${i}`} cx={xFor(i)} cy={yFor(v)} r="2.5" fill="#DC2626" />
      ))}
      {revenue.map((v, i) => (
        <circle key={`r${i}`} cx={xFor(i)} cy={yFor(v)} r="2.5" fill="#6B6860" />
      ))}
    </svg>
  );
}
