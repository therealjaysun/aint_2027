import type { Supplement } from "@/types";

export const supplement: Supplement = {
  slug: "takeoff-forecast",
  title: "The Takeoff: When Workloads Reach Critical Mass",
  intro:
    "The boom assumed that AI would cross into broad, economically significant automation — a 'takeoff' — within a few years of the capacity being built. This page models how far adoption actually got, by workload share, by industry, and over the adoption curve.",
  asOf: "as of Q3 2026",
  sources: ["S1", "S6"],
  datasets: [
    {
      title: "Share of automatable work actually automated",
      subtitle: "The adoption curve, flattening short of the assumed takeoff",
      asOf: "2022 → 2028E",
      unit: "%",
      chartType: "area",
      series: [
        {
          id: "adopted",
          name: "Automated",
          points: [
            { x: "2022", y: 3 },
            { x: "2023", y: 7 },
            { x: "2024", y: 14 },
            { x: "2025", y: 26 },
            { x: "2026", y: 33 },
            { x: "2027E", y: 38 },
            { x: "2028E", y: 42 },
          ],
        },
      ],
      note: "Adoption is real but well below the curve the capital required. The gap is where the bubble lived.",
      sources: ["S1", "S6"],
    },
    {
      title: "AI-attributed revenue by industry",
      subtitle: "Which sectors actually converted into revenue",
      asOf: "2023 → 2026",
      unit: "$B",
      chartType: "stackedBars",
      series: [
        {
          id: "software",
          name: "Software & media",
          points: [
            { x: "2023", y: 22 },
            { x: "2024", y: 58 },
            { x: "2025", y: 120 },
            { x: "2026", y: 138 },
          ],
        },
        {
          id: "services",
          name: "Professional services",
          points: [
            { x: "2023", y: 8 },
            { x: "2024", y: 24 },
            { x: "2025", y: 62 },
            { x: "2026", y: 80 },
          ],
        },
        {
          id: "enterprise",
          name: "Enterprise & ops",
          points: [
            { x: "2023", y: 5 },
            { x: "2024", y: 16 },
            { x: "2025", y: 44 },
            { x: "2026", y: 66 },
          ],
        },
      ],
      note: "Revenue concentrated in a few high-margin verticals — not the broad economic takeoff that the capacity implied.",
      sources: ["S1"],
    },
    {
      title: "Enterprise adoption curve",
      subtitle: "Share of large firms with production AI deployments",
      asOf: "2022 → 2027E",
      unit: "%",
      chartType: "line",
      series: [
        {
          id: "enterprise",
          name: "Production deployments",
          points: [
            { x: "2022", y: 6 },
            { x: "2023", y: 15 },
            { x: "2024", y: 31 },
            { x: "2025", y: 49 },
            { x: "2026", y: 58 },
            { x: "2027E", y: 63 },
          ],
        },
      ],
      note: "Breadth of adoption grew, but the marginal return on each additional data center declined.",
      sources: ["S1", "S6"],
    },
  ],
};
