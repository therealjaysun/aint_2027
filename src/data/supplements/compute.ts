import type { Supplement } from "@/types";

export const supplement: Supplement = {
  slug: "compute-forecast",
  title: "Compute Supply & Demand",
  intro:
    "The core of the scenario is a gap: committed compute capacity grew far ahead of identifiable workloads. This page traces that gap across capital spending, pricing, the data-center build-out, and where the money actually went.",
  asOf: "as of Q3 2026",
  sources: ["S1", "S5"],
  datasets: [
    {
      title: "Committed capacity vs. identifiable demand",
      subtitle: "The widening gap that defined the bubble",
      asOf: "2022 → 2027E",
      unit: "GW",
      chartType: "groupedBars",
      series: [
        {
          id: "capacity",
          name: "Committed capacity",
          points: [
            { x: "2022", y: 12 },
            { x: "2023", y: 38 },
            { x: "2024", y: 84 },
            { x: "2025", y: 168 },
            { x: "2026", y: 224 },
            { x: "2027E", y: 176 },
          ],
        },
        {
          id: "demand",
          name: "Identifiable demand",
          points: [
            { x: "2022", y: 9 },
            { x: "2023", y: 26 },
            { x: "2024", y: 52 },
            { x: "2025", y: 88 },
            { x: "2026", y: 120 },
            { x: "2027E", y: 132 },
          ],
        },
      ],
      note: "The 2025–2026 divergence — capacity outrunning demand by over 1.8× — is the defining imbalance.",
      sources: ["S1", "S5"],
    },
    {
      title: "Inference price index",
      subtitle: "Unit price of compute, falling faster than revenue grew",
      asOf: "2022 → 2027E",
      unit: "index pts",
      chartType: "line",
      series: [
        {
          id: "price",
          name: "Inference price",
          points: [
            { x: "2022", y: 100 },
            { x: "2023", y: 64 },
            { x: "2024", y: 38 },
            { x: "2025", y: 21 },
            { x: "2026", y: 9 },
            { x: "2027E", y: 5 },
          ],
        },
      ],
      note: "Falling unit prices cut both ways: they enabled demand, but they destroyed the margin story that supported valuations.",
      sources: ["S5"],
    },
    {
      title: "Data-center pipeline by year",
      subtitle: "Gigawatts of announced capacity, with the 2026–2027 portion deferred",
      asOf: "2024 → 2027E",
      unit: "GW",
      chartType: "bars",
      series: [
        {
          id: "pipeline",
          name: "Announced",
          points: [
            { x: "2024", y: 84 },
            { x: "2025", y: 120 },
            { x: "2026", y: 156 },
            { x: "2027E", y: 92 },
          ],
        },
      ],
      note: "The drop in the 2027E bar is the deferred share — projects pushed out or abandoned as financing unwound.",
      sources: ["S5"],
    },
    {
      title: "Where the compute money went",
      subtitle: "Composition of peak-year AI capex",
      asOf: "2025",
      unit: "%",
      chartType: "donut",
      series: [
        {
          id: "mix",
          name: "Spend",
          points: [
            { x: "Accelerators", y: 58 },
            { x: "Data centers", y: 22 },
            { x: "Power & cooling", y: 11 },
            { x: "Networking", y: 5 },
            { x: "Software & tooling", y: 4 },
          ],
        },
      ],
      sources: ["S1"],
    },
  ],
};
