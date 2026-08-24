import type { Supplement } from "@/types";

export const supplement: Supplement = {
  slug: "ai-goals-forecast",
  title: "AI Research Goals & Progress",
  intro:
    "Part of what justified the capital was the expectation that research would keep delivering step-changes. This page measures actual progress against a set of defined capability goals, and shows where the research frontier genuinely advanced — and where it stalled.",
  asOf: "as of Q3 2026",
  sources: ["S6"],
  datasets: [
    {
      title: "Progress toward capability goals",
      subtitle: "Completion against a fixed benchmark scale, 2023 → 2027E",
      asOf: "2023 → 2027E",
      unit: "%",
      chartType: "groupedBars",
      series: [
        {
          id: "2023",
          name: "2023",
          points: [
            { x: "Reasoning", y: 42 },
            { x: "Coding", y: 58 },
            { x: "Multimodal", y: 35 },
            { x: "Agentic", y: 18 },
            { x: "Long-context", y: 40 },
          ],
        },
        {
          id: "2027E",
          name: "2027E",
          points: [
            { x: "Reasoning", y: 66 },
            { x: "Coding", y: 84 },
            { x: "Multimodal", y: 61 },
            { x: "Agentic", y: 44 },
            { x: "Long-context", y: 72 },
          ],
        },
      ],
      note: "Progress is real across every goal, but it is incremental — not the step-change the timeline required.",
      sources: ["S6"],
    },
    {
      title: "Research output by area",
      subtitle: "Where the field's effort concentrated",
      asOf: "2026",
      unit: "%",
      chartType: "donut",
      series: [
        {
          id: "areas",
          name: "Research effort",
          points: [
            { x: "Scaling & efficiency", y: 34 },
            { x: "Reasoning & planning", y: 26 },
            { x: "Multimodal", y: 18 },
            { x: "Agents & tool use", y: 14 },
            { x: "Safety & alignment", y: 8 },
          ],
        },
      ],
      sources: ["S6"],
    },
    {
      title: "Distance to open-ended goals",
      subtitle: "Remaining gap to the most ambitious targets",
      asOf: "2023 → 2027E",
      unit: "gap index",
      chartType: "line",
      series: [
        {
          id: "gap",
          name: "Remaining gap",
          points: [
            { x: "2023", y: 100 },
            { x: "2024", y: 88 },
            { x: "2025", y: 74 },
            { x: "2026", y: 63 },
            { x: "2027E", y: 55 },
          ],
        },
      ],
      note: "The gap to the most ambitious goals narrowed steadily but never collapsed — the premise of the fastest growth scenarios.",
      sources: ["S6"],
    },
  ],
};
