import { bubble, quarters13 } from "@/data/scenario-charts";

// C7 — the bubble: sector market cap (left axis, $T) vs EV/revenue (right
// axis, ×). A dashed vertical marks the peak at 2026-07 (95×).

const W = 720;
const H = 320;
const M = { l: 52, r: 52, t: 36, b: 40 };

const CAP_MAX = 10;
const MULT_MAX = 100;

export default function Bubble() {
  const xFor = (i: number) => M.l + (i / (quarters13.length - 1)) * (W - M.l - M.r);
  const yCap = (v: number) => H - M.b - (v / CAP_MAX) * (H - M.t - M.b);
  const yMult = (v: number) => H - M.b - (v / MULT_MAX) * (H - M.t - M.b);
  const line = (vals: number[], y: (v: number) => number) =>
    vals.map((v, i) => `${i === 0 ? "M" : "L"}${xFor(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");

  const capSeries = bubble.points.map((p) => p.cap);
  const multSeries = bubble.points.map((p) => p.multiple);
  const peakI = quarters13.indexOf(bubble.peak);
  const peakX = xFor(peakI);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full"
      role="img"
      aria-label="Sector market cap in trillions of dollars versus EV over revenue multiple, with a peak marker in August 2026."
    >
      <g>
        <rect x={M.l} y={M.t - 26} width="11" height="3" fill="#2563EB" />
        <text x={M.l + 16} y={M.t - 20} fontSize="12" fill="#1A1A18">
          Market cap ($T)
        </text>
        <rect x={M.l + 150} y={M.t - 26} width="11" height="3" fill="#DC2626" />
        <text x={M.l + 166} y={M.t - 20} fontSize="12" fill="#1A1A18">
          EV / revenue (×)
        </text>
      </g>

      {[0, 2, 4, 6, 8, 10].map((v) => (
        <g key={`c${v}`}>
          <line x1={M.l} x2={W - M.r} y1={yCap(v)} y2={yCap(v)} stroke="#E5E2DA" strokeWidth="1" />
          <text x={M.l - 8} y={yCap(v) + 4} textAnchor="end" fontSize="11" fill="#2563EB" className="tabnum">
            {v}
          </text>
        </g>
      ))}
      {[0, 25, 50, 75, 100].map((v) => (
        <g key={`m${v}`}>
          <text x={W - M.r + 8} y={yMult(v) + 4} fontSize="11" fill="#DC2626" className="tabnum">
            {v}×
          </text>
        </g>
      ))}
      <line x1={M.l} x2={W - M.r} y1={H - M.b} y2={H - M.b} stroke="#6B6860" strokeWidth="1" />
      {quarters13.map((q, i) =>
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

      <line
        x1={peakX}
        y1={M.t - 6}
        x2={peakX}
        y2={H - M.b}
        stroke="#1A1A18"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      <text x={peakX} y={M.t - 12} textAnchor="middle" fontSize="11" fontWeight="600" fill="#1A1A18">
        Peak, Aug 2026
      </text>

      <path d={line(capSeries, yCap)} fill="none" stroke="#2563EB" strokeWidth="2" />
      <path d={line(multSeries, yMult)} fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="6 3" />
      <circle cx={peakX} cy={yMult(multSeries[peakI])} r="4" fill="#DC2626" />
      <circle cx={peakX} cy={yCap(capSeries[peakI])} r="4" fill="#2563EB" />
    </svg>
  );
}
