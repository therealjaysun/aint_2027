import { scenarioProb } from "@/data/scenario-charts";

// C5 — the authors' posterior at the branch: three horizontal bars.

const W = 720;
const H = 200;
const M = { l: 120, r: 80, t: 16, b: 16 };

const bars = scenarioProb.bars;
const rowH = (H - M.t - M.b) / bars.length;
const barH = 30;
const maxPct = Math.max(...bars.map((p) => p.value)) * 1.15;

const toneColor: Record<string, string> = {
  red: "#DC2626",
  blue: "#2563EB",
  muted: "#6B6860",
};

export default function ScenarioProb() {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full"
      role="img"
      aria-label="Authors' subjective probabilities at the April 2027 branch: crash, soft landing, takeoff."
    >
      {bars.map((p, i) => {
        const y = M.t + i * rowH + (rowH - barH) / 2;
        const w = (p.value / maxPct) * (W - M.l - M.r);
        const color = toneColor[p.color] ?? "#6B6860";
        return (
          <g key={p.label}>
            <text
              x={M.l - 12}
              y={y + barH / 2 + 4}
              textAnchor="end"
              fontSize="13"
              fontWeight="600"
              fill="#1A1A18"
            >
              {p.label}
            </text>
            <rect x={M.l} y={y} width={w} height={barH} fill={color} fillOpacity="0.85" />
            <text
              x={M.l + w + 10}
              y={y + barH / 2 + 5}
              fontSize="14"
              fontWeight="700"
              fill={color}
              className="tabnum"
            >
              {p.value}%
            </text>
          </g>
        );
      })}
    </svg>
  );
}
