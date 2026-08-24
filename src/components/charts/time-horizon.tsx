import { timeHorizon } from "@/data/scenario-charts";

// C4 — task-horizon line with a shaded "plateau" band (hand-rolled SVG, log scale).

const W = 720;
const H = 280;
const M = { l: 56, r: 24, t: 32, b: 36 };

const tFor = (q: string) => {
  const [y, m] = q.split("-").map(Number);
  return y + (m - 1) / 12;
};

const LOG_MIN = -2; // 10 min
const LOG_MAX = 1; // 10 h

const xFor = (t: number) =>
  M.l + ((t - tFor("2023-01")) / (tFor("2027-07") - tFor("2023-01"))) * (W - M.l - M.r);
const yFor = (v: number) =>
  H - M.b - ((Math.log10(v) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * (H - M.t - M.b);

const fmt = (h: number) => (h >= 1 ? `${h}h` : `${Math.round(h * 60)}min`);

const pts = timeHorizon.points.map((p) => ({ ...p, t: tFor(p.date) }));
const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${xFor(p.t).toFixed(1)},${yFor(p.h).toFixed(1)}`).join(" ");

export default function TimeHorizon() {
  const bandX1 = xFor(tFor(timeHorizon.plateau.from));
  const bandX2 = xFor(tFor(timeHorizon.plateau.to));
  const years = [2023, 2024, 2025, 2026, 2027];
  const decades = [0.1, 1, 10];

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full"
      role="img"
      aria-label="Median task horizon in hours (log scale) from 2023 to April 2027, with a plateau band from mid 2026."
    >
      <rect
        x={bandX1}
        y={M.t - 8}
        width={bandX2 - bandX1}
        height={H - M.t - M.b + 8}
        fill="#2563EB"
        fillOpacity="0.06"
      />
      <text
        x={(bandX1 + bandX2) / 2}
        y={M.t - 12}
        textAnchor="middle"
        fontSize="11"
        fontWeight="600"
        fill="#2563EB"
      >
        {timeHorizon.plateau.label}
      </text>
      {decades.map((v) => (
        <g key={v}>
          <line x1={M.l} x2={W - M.r} y1={yFor(v)} y2={yFor(v)} stroke="#E5E2DA" strokeWidth="1" />
          <text x={M.l - 8} y={yFor(v) + 4} textAnchor="end" fontSize="11" fill="#6B6860" className="tabnum">
            {fmt(v)}
          </text>
        </g>
      ))}
      <line
        x1={M.l}
        x2={W - M.r}
        y1={yFor(Math.pow(10, LOG_MIN))}
        y2={yFor(Math.pow(10, LOG_MIN))}
        stroke="#6B6860"
        strokeWidth="1"
      />
      {years.map((y) => (
        <text
          key={y}
          x={xFor(y)}
          y={H - M.b + 20}
          textAnchor="middle"
          fontSize="11"
          fill="#6B6860"
          className="tabnum"
        >
          {y}
        </text>
      ))}

      <path d={path} fill="none" stroke="#2563EB" strokeWidth="2" />
      {pts.map((p) => (
        <g key={p.date}>
          <circle cx={xFor(p.t)} cy={yFor(p.h)} r="3.5" fill="#2563EB" />
          <text
            x={xFor(p.t)}
            y={yFor(p.h) - 10}
            textAnchor="middle"
            fontSize="11"
            fill="#6B6860"
            className="tabnum"
          >
            {fmt(p.h)}
          </text>
        </g>
      ))}
    </svg>
  );
}
