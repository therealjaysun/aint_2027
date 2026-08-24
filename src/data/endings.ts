import type { Ending, EndingComparison } from "@/types";

// The two branch endings. Colors match the locked design tokens (blue = Soft
// Landing, red = The Crash).
export const endings: Ending[] = [
  {
    id: "A",
    name: "The Soft Landing",
    color: "#2563EB",
    tagline: "An orderly correction leaves a smaller, healthier AI economy.",
    summary:
      "The burst is painful but contained. Debt is restructured, capacity is repurposed rather than abandoned, and a leaner set of AI businesses emerges. The sector shrinks, stabilizes, and begins to grow again from a realistic base.",
    branches: [
      {
        label: "Orderly debt restructuring",
        detail: "The largest positions are renegotiated rather than foreclosed; no systemic contagion.",
      },
      {
        label: "Capacity repurposed",
        detail: "Deferred data centers find second lives in inference, HPC, and sovereign workloads.",
      },
      {
        label: "A leaner, profitable core",
        detail: "Surviving companies are smaller in count but real in revenue.",
      },
    ],
  },
  {
    id: "B",
    name: "The Crash",
    color: "#DC2626",
    tagline: "A sharper, debt-led unwind leaves a scarred, more cautious industry.",
    summary:
      "The correction is steep and fast. Leveraged positions fail, several projects are abandoned outright, and the sector spends years working off a glut it can no longer justify. Progress slows, regulation tightens, and the next wave of capability arrives later and more conservatively.",
    branches: [
      {
        label: "Leveraged positions fail",
        detail: "Distressed debt is written down; sponsors and private credit take lasting losses.",
      },
      {
        label: "Capacity abandoned",
        detail: "Projects that cannot be repurposed are shuttered, stranding sunk costs.",
      },
      {
        label: "A scarred, cautious industry",
        detail: "The next build-out is slower, more profitable per unit, and far more risk-averse.",
      },
    ],
  },
];

export const endingComparison: EndingComparison[] = [
  { dimension: "Speed of correction", a: "Measured, over ~12 months", b: "Sharp, over a few quarters" },
  { dimension: "Debt outcome", a: "Restructured, contained", b: "Large write-downs, contagion" },
  { dimension: "Capacity", a: "Repurposed", b: "Partly abandoned" },
  { dimension: "Next capability wave", a: "Arrives on schedule", b: "Delayed, more conservative" },
  { dimension: "Regulation", a: "Targeted oversight", b: "Broad, cautionary rules" },
];
