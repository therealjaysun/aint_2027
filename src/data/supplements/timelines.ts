import type { Supplement } from "@/types";

export const supplement: Supplement = {
  slug: "timelines-forecast",
  title: "Capability & Investment Timelines",
  intro:
    "The bubble was built on a specific timeline assumption: that capability would arrive fast enough to absorb the capacity being built. This page compares what was actually delivered against what the investment implied, and shows the gap between the two clocks.",
  asOf: "as of Q3 2026",
  sources: ["S1", "S6"],
  datasets: [
    {
      title: "Capability vs. the capability the capital assumed",
      subtitle: "What was delivered, and what the spending plan required",
      asOf: "2022 → 2027E",
      unit: "index pts",
      chartType: "line",
      series: [
        {
          id: "delivered",
          name: "Delivered capability",
          points: [
            { x: "2022", y: 100 },
            { x: "2023", y: 152 },
            { x: "2024", y: 210 },
            { x: "2025", y: 285 },
            { x: "2026", y: 340 },
            { x: "2027E", y: 382 },
          ],
        },
        {
          id: "assumed",
          name: "Capability implied by capex",
          points: [
            { x: "2022", y: 100 },
            { x: "2023", y: 170 },
            { x: "2024", y: 260 },
            { x: "2025", y: 380 },
            { x: "2026", y: 520 },
            { x: "2027E", y: 680 },
          ],
        },
      ],
      note: "The two lines never converged: the capital assumed a capability curve that never materialized.",
      sources: ["S6"],
    },
    {
      title: "Investment by wave",
      subtitle: "Three capital waves, each larger than the last",
      asOf: "2022 → 2026",
      unit: "$B",
      chartType: "stackedBars",
      series: [
        {
          id: "wave1",
          name: "Foundation models",
          points: [
            { x: "2022", y: 30 },
            { x: "2023", y: 60 },
            { x: "2024", y: 90 },
            { x: "2025", y: 120 },
            { x: "2026", y: 110 },
          ],
        },
        {
          id: "wave2",
          name: "Compute & infrastructure",
          points: [
            { x: "2022", y: 20 },
            { x: "2023", y: 44 },
            { x: "2024", y: 96 },
            { x: "2025", y: 190 },
            { x: "2026", y: 140 },
          ],
        },
        {
          id: "wave3",
          name: "Application layer",
          points: [
            { x: "2022", y: 4 },
            { x: "2023", y: 10 },
            { x: "2024", y: 24 },
            { x: "2025", y: 52 },
            { x: "2026", y: 62 },
          ],
        },
      ],
      note: "The 2025 peak of the infrastructure wave is what broke first when demand failed to follow.",
      sources: ["S1"],
    },
    {
      title: "Time to key capability milestones",
      subtitle: "How quickly the assumed timeline compressed",
      asOf: "2024 → 2026",
      unit: "years",
      chartType: "bars",
      series: [
        {
          id: "time",
          name: "Assumed time to milestone",
          points: [
            { x: "2024", y: 4.2 },
            { x: "2025", y: 2.8 },
            { x: "2026", y: 1.9 },
          ],
        },
      ],
      note: "As each year passed, the timeline the capital required got more aggressive — and more detached from observed progress.",
      sources: ["S6"],
    },
  ],
};
