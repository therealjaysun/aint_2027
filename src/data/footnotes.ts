import type { Footnote, Methodology, SourceRef } from "@/types";

// All sources in this project are fictional/hypothetical. The site is a
// scenario, not a dataset, so figures are illustrative. This is stated in the
// disclaimer and in /footnotes.

export const sources: SourceRef[] = [
  {
    id: "S1",
    name: "Global AI Capex Tracker, Q2 2026 (hypothetical)",
    accessed: "2026-07-01",
  },
  {
    id: "S2",
    name: "AI Jobs Index, June 2026 (hypothetical)",
    accessed: "2026-07-01",
  },
  {
    id: "S3",
    name: "AI Sector Index, 2026 (hypothetical)",
    accessed: "2026-07-01",
  },
  {
    id: "S4",
    name: "AI Valuation Survey, 2026 (hypothetical)",
    accessed: "2026-07-01",
  },
  {
    id: "S5",
    name: "GPU & Compute Supply-Chain Review, Q3 2026 (hypothetical)",
    accessed: "2026-07-01",
  },
  {
    id: "S6",
    name: "AI Research Frontier Survey, 2026 (hypothetical)",
    accessed: "2026-07-01",
  },
  {
    id: "S7",
    name: "AI Safety & Incident Database, 2026 (hypothetical)",
    accessed: "2026-07-01",
  },
];

export const footnotes: Footnote[] = [
  {
    id: "fn-1",
    text: "All figures on this site are illustrative and drawn from hypothetical sources created for the scenario. They do not represent real companies, real markets, or real measurements.",
  },
  {
    id: "fn-2",
    text: "Companies and models named here (OpenLattice, DeepPine, VektorAI, HelioCompute, Lattice-3, Atlas-1, and others) are fictional and any resemblance to real entities is coincidental.",
  },
  {
    id: "fn-3",
    text: "The two endings are branching projections, not predictions. They are offered to frame the range of plausible outcomes, not to forecast a single future.",
  },
];

export const methodology: Methodology[] = [
  {
    id: "m1",
    title: "How the scenario is built",
    paragraphs: [
      "ain't 2027 is a structured, data-driven thought experiment. It takes the observable shape of a technology infrastructure boom — rising capital expenditure, stretching valuations, a demand gap — and projects it forward under explicit, stated assumptions.",
      "Each figure is tied to a labeled source and a date. Where a number is an estimate rather than a measurement, that is noted inline. The goal is transparency about what is assumption and what is inference, not false precision.",
    ],
  },
  {
    id: "m2",
    title: "Assumptions and their limits",
    paragraphs: [
      "The scenario assumes a continued step-change in model capability, a large and mostly-financed build-out of compute capacity, and a gap between that capacity and identifiable demand. These assumptions drive the timing of the burst.",
      "The two endings branch on how the debt and the physical capacity are resolved. Everything else is held constant across both branches so the difference can be read clearly.",
    ],
  },
  {
    id: "m3",
    title: "How to use this site",
    paragraphs: [
      "Read the timeline for the arc, the summary for the distilled arguments, and the supplements for the underlying datasets. The footnotes and method pages state what is assumption, what is inference, and what is simply fictional.",
    ],
  },
];

export const correctionsLog: { date: string; note: string }[] = [
  { date: "2026-07-01", note: "Initial publication of the scenario and all placeholders." },
];
