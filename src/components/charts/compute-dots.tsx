import { computeDots } from "@/data/scenario-charts";

// C1 — dot plot of frontier training runs on a log axis (hand-rolled SVG,
// since recharts' log scale is flaky). Dot radius ∝ share of 2025–26 compute.

const W = 720;
const H = 300;
const M = { l: 64, r: 24, t: 28, b: 40 };

const LOG_MIN = 27;
const LOG_MAX = 31;

const xFor = (year: number) => M.l + ((year - 2024.5) / (2026.5 - 2024.5)) * (W - M.l - M.r);
const yFor = (log: number) =>
  H - M.b - ((Math.min(Math.max(log, LOG_MIN), LOG_MAX) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * (H - M.t - M.b);

// Two models trained in 2025 need horizontal room; nudge them apart.
const shifts: Record<string, number> = { "Lattice-3": -44, "Lattice-4": 36, "Atlas-1": 0 };

export default function ComputeDots() {
  const decades = [27, 28, 29, 30, 31];
  const years = [2024, 2025, 2026];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full"
      role="img"
      aria-label="Training compute by model on a log scale, with dot size showing share of 2025–26 frontier compute."
    >
      {decades.map((d) => (
        <g key={d}>
          <line x1={M.l} x2={W - M.r} y1={yFor(d)} y2={yFor(d)} stroke="#E5E2DA" strokeWidth="1" />
          <text
            x={M.l - 8}
            y={yFor(d) + 4}
            textAnchor="end"
            fontSize="11"
            fill="#6B6860"
            className="tabnum"
          >
            1e{d}
          </text>
        </g>
      ))}
      {years.map((y) => (
        <text
          key={y}
          x={xFor(y + 0.5)}
          y={H - M.b + 20}
          textAnchor="middle"
          fontSize="11"
          fill="#6B6860"
          className="tabnum"
        >
          {y}
        </text>
      ))}
      <line x1={M.l} x2={W - M.r} y1={H - M.b} y2={H - M.b} stroke="#6B6860" strokeWidth="1" />
      <text x={M.l} y={M.t - 10} fontSize="11" fill="#6B6860">
        log₁₀ FLOP
      </text>

      {computeDots.points.map((p) => {
        const cx = xFor(p.year) + (shifts[p.model] ?? 0);
        const cy = yFor(p.log);
        const r = 5 + p.share * 0.2;
        return (
          <g key={p.model}>
            <circle cx={cx} cy={cy} r={r} fill="#2563EB" fillOpacity="0.15" stroke="#2563EB" strokeWidth="1.5" />
            <text x={cx} y={cy - r - 14} textAnchor="middle" fontSize="13" fontWeight="600" fill="#1A1A18">
              {p.model}
            </text>
            <text x={cx} y={cy - r - 2} textAnchor="middle" fontSize="11" fill="#6B6860" className="tabnum">
              log {p.log} · {p.share}% of 2025–26
            </text>
          </g>
        );
      })}
    </svg>
  );
}
