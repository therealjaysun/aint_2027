// Datasets for the flagship scenario charts C1–C8 (master plan §6).
// All values are fictional, per the ain't 2027 premise.
// C6 and C8 are consumed in two variants: "intro" (pre-branch) and "full"
// (through the April 2027 branch point).

import type { ScenarioChartId } from "@/types";

export interface ScenarioChart {
  id: string;
  kind: ScenarioChartId;
  unit: string;
  sources: string[];
}

// Shared quarterly spine, 2024-01 → 2027-01 (13 quarters).
export const quarters13 = [
  "2024-01",
  "2024-04",
  "2024-07",
  "2024-10",
  "2025-01",
  "2025-04",
  "2025-07",
  "2025-10",
  "2026-01",
  "2026-04",
  "2026-07",
  "2026-10",
  "2027-01",
] as const;

// C1 — frontier training compute, log scale (dot grid; dot size = share of
// total 2025–26 frontier training compute; remainder: other frontier runs).
export const computeDots: ScenarioChart & {
  points: { model: string; log: number; share: number; year: number }[];
} = {
  id: "c1",
  kind: "computeDots",
  unit: "FLOP (log scale)",
  sources: ["S1"],
  points: [
    { model: "Lattice-3", log: 28.08, share: 25, year: 2025 },
    { model: "Lattice-4", log: 28.54, share: 30, year: 2025 },
    { model: "Atlas-1", log: 30.32, share: 43, year: 2026 },
  ],
};

// C2 — China AI training compute by region (GW), quarterly.
// CDZ share of the total: 12% (2024) → 51% (April 2027).
export const chinaCompute: ScenarioChart & {
  series: { key: "cdz" | "deepPine" | "china"; name: string; color: string }[];
  rows: { q: string; cdz: number; deepPine: number; china: number }[];
} = {
  id: "c2",
  kind: "chinaCompute",
  unit: "GW",
  sources: ["S2"],
  series: [
    { key: "cdz", name: "CDZ", color: "#DC2626" },
    { key: "deepPine", name: "Rest of DeepPine", color: "#D97706" },
    { key: "china", name: "Rest of China", color: "#6B6860" },
  ],
  rows: [
    { q: "2024-01", cdz: 2.9, deepPine: 3.6, china: 17.5 },
    { q: "2024-04", cdz: 3.5, deepPine: 4.1, china: 19.4 },
    { q: "2024-07", cdz: 4.2, deepPine: 4.8, china: 21.0 },
    { q: "2024-10", cdz: 5.4, deepPine: 5.8, china: 22.8 },
    { q: "2025-01", cdz: 7.6, deepPine: 7.2, china: 25.2 },
    { q: "2025-04", cdz: 10.6, deepPine: 9.1, china: 28.3 },
    { q: "2025-07", cdz: 15.1, deepPine: 11.6, china: 31.3 },
    { q: "2025-10", cdz: 21.6, deepPine: 15.1, china: 35.3 },
    { q: "2026-01", cdz: 30.4, deepPine: 20.2, china: 41.4 },
    { q: "2026-04", cdz: 42.5, deepPine: 27.1, china: 48.4 },
    { q: "2026-07", cdz: 57.0, deepPine: 36.0, china: 57.0 },
    { q: "2026-10", cdz: 79.3, deepPine: 46.0, china: 58.7 },
    { q: "2027-01", cdz: 109.1, deepPine: 55.6, china: 49.3 },
  ],
};

// C3 — allocation of committed frontier compute, 2024 vs 2027 (% of total).
export const computeAllocation: ScenarioChart & {
  categories: string[];
  series: { key: string; name: string; color: string; values: number[] }[];
} = {
  id: "c3",
  kind: "computeAllocation",
  unit: "% of committed frontier compute",
  sources: ["S1", "S3"],
  categories: ["2024", "2027"],
  series: [
    { key: "research", name: "Research", color: "#2563EB", values: [45, 24] },
    { key: "training", name: "Training", color: "#D97706", values: [30, 52] },
    { key: "dataGen", name: "Data generation", color: "#6B6860", values: [12, 10] },
    { key: "deployment", name: "Deployment", color: "#15803D", values: [13, 14] },
  ],
};

// C4 — median task horizon (hours, log scale) 2023 → April 2027,
// with the plateau band from mid-2026 onward.
export const timeHorizon: ScenarioChart & {
  points: { date: string; h: number }[];
  plateau: { from: string; to: string; label: string };
} = {
  id: "c4",
  kind: "timeHorizon",
  unit: "hours (log scale)",
  sources: ["S3"],
  points: [
    { date: "2023-01", h: 0.0167 },
    { date: "2024-01", h: 0.25 },
    { date: "2024-07", h: 0.5 },
    { date: "2025-01", h: 1.0 },
    { date: "2025-07", h: 2.0 },
    { date: "2026-01", h: 3.0 },
    { date: "2026-06", h: 4.2 },
    { date: "2026-12", h: 4.5 },
    { date: "2027-04", h: 4.8 },
  ],
  plateau: { from: "2026-06", to: "2027-04", label: "The plateau" },
};

// C5 — authors' subjective posterior over the branch, April 2027.
export const scenarioProb: ScenarioChart & {
  bars: { label: string; value: number; color: "red" | "blue" | "muted" }[];
} = {
  id: "c5",
  kind: "scenarioProb",
  unit: "% (subjective posterior, April 2027)",
  sources: ["S5"],
  bars: [
    { label: "Crash (full unwind)", value: 61, color: "red" },
    { label: "Soft landing", value: 31, color: "blue" },
    { label: "Takeoff by 2027", value: 8, color: "muted" },
  ],
};

// C6 — the scissors: annual AI capex vs AI revenue run-rate ($T), quarterly.
// intro = first 8 points (through 2025-10); full = all 13.
export const capexScissors: ScenarioChart & {
  points: { q: string; capex: number; revenue: number }[];
} = {
  id: "c6",
  kind: "capexScissors",
  unit: "$T, annual run-rate",
  sources: ["S1", "S2"],
  points: [
    { q: "2024-01", capex: 0.5, revenue: 0.05 },
    { q: "2024-04", capex: 0.56, revenue: 0.06 },
    { q: "2024-07", capex: 0.63, revenue: 0.07 },
    { q: "2024-10", capex: 0.71, revenue: 0.08 },
    { q: "2025-01", capex: 0.8, revenue: 0.09 },
    { q: "2025-04", capex: 0.92, revenue: 0.1 },
    { q: "2025-07", capex: 1.05, revenue: 0.11 },
    { q: "2025-10", capex: 1.2, revenue: 0.13 },
    { q: "2026-01", capex: 1.4, revenue: 0.15 },
    { q: "2026-04", capex: 1.7, revenue: 0.19 },
    { q: "2026-07", capex: 2.0, revenue: 0.23 },
    { q: "2026-10", capex: 2.4, revenue: 0.27 },
    { q: "2027-01", capex: 2.9, revenue: 0.32 },
  ],
};

// C7 — the bubble: OpenLattice market cap ($T, left) and sector
// EV/revenue (×, right), quarterly. Peak at 2026-07 (Aug 2026).
export const bubble: ScenarioChart & {
  points: { q: string; cap: number; multiple: number }[];
  peak: (typeof quarters13)[number];
} = {
  id: "c7",
  kind: "bubble",
  unit: "$T (left) · × EV/revenue (right)",
  sources: ["S4"],
  peak: "2026-07",
  points: [
    { q: "2024-01", cap: 2.1, multiple: 22 },
    { q: "2024-04", cap: 2.4, multiple: 24 },
    { q: "2024-07", cap: 2.8, multiple: 25 },
    { q: "2024-10", cap: 3.2, multiple: 27 },
    { q: "2025-01", cap: 3.7, multiple: 29 },
    { q: "2025-04", cap: 4.3, multiple: 32 },
    { q: "2025-07", cap: 5.0, multiple: 38 },
    { q: "2025-10", cap: 5.9, multiple: 44 },
    { q: "2026-01", cap: 6.8, multiple: 52 },
    { q: "2026-04", cap: 7.6, multiple: 62 },
    { q: "2026-07", cap: 8.9, multiple: 95 },
    { q: "2026-10", cap: 8.1, multiple: 84 },
    { q: "2027-01", cap: 7.4, multiple: 71 },
  ],
};

// C8 — the three branch indicators, quarterly 2025-01 → 2027-01 (9 points).
// intro = first 7 points (through the Aug 2026 peak); full = all 9.
export const crashIndicators: ScenarioChart & {
  points: {
    q: string;
    igSpread: number; // bps
    reit: number; // index, 2025 = 100
    gpu: number; // $/hr spot
  }[];
} = {
  id: "c8",
  kind: "crashIndicators",
  unit: "bps · index · $/hr",
  sources: ["S4", "S5"],
  points: [
    { q: "2025-01", igSpread: 120, reit: 100, gpu: 3.1 },
    { q: "2025-04", igSpread: 134, reit: 104, gpu: 3.05 },
    { q: "2025-07", igSpread: 152, reit: 108, gpu: 2.95 },
    { q: "2025-10", igSpread: 178, reit: 113, gpu: 2.82 },
    { q: "2026-01", igSpread: 210, reit: 118, gpu: 2.55 },
    { q: "2026-04", igSpread: 280, reit: 122, gpu: 2.2 },
    { q: "2026-07", igSpread: 410, reit: 111, gpu: 1.75 },
    { q: "2026-10", igSpread: 560, reit: 78, gpu: 1.25 },
    { q: "2027-01", igSpread: 640, reit: 62, gpu: 0.95 },
  ],
};

export const scenarioCharts = {
  computeDots,
  chinaCompute,
  computeAllocation,
  timeHorizon,
  scenarioProb,
  capexScissors,
  bubble,
  crashIndicators,
};
