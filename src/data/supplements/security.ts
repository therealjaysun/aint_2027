import type { Supplement } from "@/types";

export const supplement: Supplement = {
  slug: "security-forecast",
  title: "AI Security Risk",
  intro:
    "As capability and deployment both scaled, the security surface scaled with them. This page tracks the evolution of AI-related security incidents, their types, and the balance between defensive investment and the threat environment — the risk dimension of the boom-and-bust.",
  asOf: "as of Q3 2026",
  sources: ["S7"],
  datasets: [
    {
      title: "Reported AI security incidents",
      subtitle: "Year-over-year, 2022 → 2027E",
      asOf: "2022 → 2027E",
      unit: "incidents",
      chartType: "line",
      series: [
        {
          id: "incidents",
          name: "Reported incidents",
          points: [
            { x: "2022", y: 120 },
            { x: "2023", y: 340 },
            { x: "2024", y: 760 },
            { x: "2025", y: 1580 },
            { x: "2026", y: 2140 },
            { x: "2027E", y: 1890 },
          ],
        },
      ],
      note: "The spike tracks deployment scale; the 2027E dip reflects the post-burst contraction in active systems.",
      sources: ["S7"],
    },
    {
      title: "Incidents by type",
      subtitle: "Composition of reported events",
      asOf: "2026",
      unit: "%",
      chartType: "donut",
      series: [
        {
          id: "types",
          name: "Incident type",
          points: [
            { x: "Prompt & data injection", y: 38 },
            { x: "Model misuse", y: 22 },
            { x: "Supply-chain", y: 16 },
            { x: "Access & credentials", y: 14 },
            { x: "Model theft / exfiltration", y: 10 },
          ],
        },
      ],
      sources: ["S7"],
    },
    {
      title: "Defensive spend vs. threat level",
      subtitle: "Did security investment keep pace with the risk it faced?",
      asOf: "2023 → 2027E",
      unit: "index pts",
      chartType: "groupedBars",
      series: [
        {
          id: "threat",
          name: "Threat level",
          points: [
            { x: "2023", y: 40 },
            { x: "2024", y: 66 },
            { x: "2025", y: 92 },
            { x: "2026", y: 100 },
            { x: "2027E", y: 88 },
          ],
        },
        {
          id: "defense",
          name: "Defensive spend",
          points: [
            { x: "2023", y: 30 },
            { x: "2024", y: 52 },
            { x: "2025", y: 78 },
            { x: "2026", y: 84 },
            { x: "2027E", y: 80 },
          ],
        },
      ],
      note: "Defense kept up on average, but the 2025–2026 gap — threat outpacing spend — is where the worst incidents landed.",
      sources: ["S7"],
    },
  ],
};
