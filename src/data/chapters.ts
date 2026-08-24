import type { Chapter } from "@/types";

// Main-scenario chapters (the "story"). Phase 1 ships placeholder prose and
// figure specs; Phase 3 expands each into full narrative, tables, and quotes.
export const chapters: Chapter[] = [
  {
    id: "c1",
    number: 1,
    title: "The Golden Age of Compute",
    subtitle: "How the capacity boom began",
    asOf: "2024 → 2025",
    blocks: [
      {
        kind: "prose",
        text: "It started the way every infrastructure boom does: with a genuine step-change in capability, and a capital response that could not quite tell where to stop.",
      },
      {
        kind: "callout",
        tone: "info",
        label: "The setup",
        text: "By the end of 2025, committed AI compute capacity was growing faster than any identifiable workload — the classic signature of a boom outpacing its own demand.",
      },
      {
        kind: "figure",
        figure: {
          id: "fig-capex-runrate",
          title: "Annual AI capex run-rate",
          kind: "bars",
          data: {
            points: [
              { x: "2022", y: 34 },
              { x: "2023", y: 96 },
              { x: "2024", y: 210 },
              { x: "2025", y: 412 },
            ],
            unit: "$B",
          },
        },
      },
    ],
    next: { label: "The Bubble", href: "#c2" },
  },
  {
    id: "c2",
    number: 2,
    title: "The Bubble",
    subtitle: "When investment outruns evidence",
    asOf: "H1 2026",
    blocks: [
      {
        kind: "prose",
        text: "The tell of a bubble is not high prices; it is the gap between what is being built and what has been shown to be needed. In H1 2026 that gap became impossible to ignore.",
      },
      {
        kind: "callout",
        tone: "warning",
        label: "The crack appears",
        text: "Valuations stretched to 12–15× forward earnings while demonstrated revenue grew at a fraction of that rate. Something had to give.",
      },
      {
        kind: "quote",
        text: "We were buying a decade's worth of capacity for a year's worth of proven demand.",
        label: "— a portfolio manager, Q2 2026",
      },
    ],
    next: { label: "The Crack", href: "#c3" },
  },
  {
    id: "c3",
    number: 3,
    title: "The Crack",
    subtitle: "The first earnings miss",
    asOf: "Jun 2026",
    blocks: [
      {
        kind: "prose",
        text: "One company's disappointing quarter was the match. VektorAI's revenue miss and guidance cut were the first public admission that the demand curve everyone had underwritten was not there.",
      },
      {
        kind: "figure",
        figure: {
          id: "fig-index-turn",
          title: "AI sector index around the turn",
          kind: "line",
          data: {
            points: [
              { x: "May", y: 640 },
              { x: "Jun", y: 505 },
              { x: "Jul", y: 412 },
            ],
            unit: "index pts",
          },
        },
      },
    ],
    next: { label: "The Fall", href: "#c4" },
  },
  {
    id: "c4",
    number: 4,
    title: "The Fall",
    subtitle: "Capex cuts cascade",
    asOf: "Jul → Sep 2026",
    blocks: [
      {
        kind: "prose",
        text: "What began as one company's problem turned out to be the sector's problem. As the largest spenders revised their build-outs, spot compute prices fell and the margin story that had supported the valuations came apart.",
      },
      {
        kind: "callout",
        tone: "danger",
        label: "The layoff wave",
        text: "Across the sector, announced headcount reductions totaled tens of thousands, concentrated in the very teams that had driven the boom.",
      },
    ],
    next: { label: "The Reckoning", href: "#c5" },
  },
  {
    id: "c5",
    number: 5,
    title: "The Reckoning",
    subtitle: "The unwind",
    asOf: "Oct → Dec 2026",
    blocks: [
      {
        kind: "prose",
        text: "The assets built for a boom that did not arrive had to be absorbed, written down, or sold. Data-center projects were deferred, private credit posted its first real impairments, and the index closed the year at its lows.",
      },
      {
        kind: "figure",
        figure: {
          id: "fig-deferred-capacity",
          title: "Committed vs. deferred capacity",
          kind: "groupedBars",
          data: {
            series: [
              { id: "committed", name: "Committed", points: [{ x: "GW", y: 140 }] },
              { id: "deferred", name: "Deferred", points: [{ x: "GW", y: 52 }] },
            ],
          },
        },
      },
    ],
    next: { label: "The Aftermath", href: "#c6" },
  },
  {
    id: "c6",
    number: 6,
    title: "The Aftermath",
    subtitle: "Picking through the wreckage",
    asOf: "2027 → 2028",
    blocks: [
      {
        kind: "prose",
        text: "The shakeout did something a boom never can: it separated durable businesses from the ones that had merely bought capacity. By the end of 2027 a smaller, more profitable set of AI companies had emerged — and the story split into two futures.",
      },
      {
        kind: "callout",
        tone: "success",
        label: "Two endings",
        text: "Whether the correction is remembered as a soft landing or a crash depends on how the debt and the remaining capacity get resolved. Explore both branches in the endings.",
      },
    ],
  },
];
