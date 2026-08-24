import type { Ending, EndingComparison } from "@/types";

// The two branch endings. Colors match the locked design tokens (blue = Soft
// Landing, red = The Crash). `sections` is the sectioned body rendered
// between the summary and the branch bullets; `callout` is the closing note.
export const endings: Ending[] = [
  {
    id: "A",
    name: "The Soft Landing",
    color: "#2563EB",
    tagline: "An orderly correction leaves a smaller, healthier AI economy.",
    summary:
      "The burst is painful but contained. Debt is restructured, capacity is repurposed rather than abandoned, and a leaner set of AI businesses emerges. The sector shrinks, stabilizes, and begins to grow again from a realistic base.",
    sections: [
      {
        heading: "The de-leveraging",
        text: "The unwind is orderly and boring, which is exactly what it should be. EV/revenue comes back down to the high 20s over eight quarters; the non-recourse facilities refinance at lower values but keep rolling; the debt is paid down, not liquidated. No single name defaults — the losses show up in the underwriting, not in the headlines.",
      },
      {
        heading: "What survived",
        text: "The compute didn't stop; it got more expensive to run and cheaper to build. The stranded capacity sells into a market that has quietly grown, and the frontier labs that were 100% debt-financed refocus on training efficiency. The task horizon keeps extending — more slowly than the multiple had expected, but it keeps extending.",
      },
      {
        heading: "The new baseline",
        text: "By late 2028 the sector is smaller, denser, and less levered. Capex is roughly 40% of peak, revenue is higher than it has ever been, and the multiple is back where the scissors matter less and the task horizon matters more. The build survives because the work it was doing all along — moving the horizon — never stopped.",
      },
    ],
    callout: {
      tone: "info",
      label: "The soft landing",
      text: "The ending most likely in the authors' posterior at the branch is a slow, managed de-leveraging: it costs the multiple, not the balance sheet. 31% probability — and the one you are supposed to be positioned for, because it is the one that is hardest to recognize while it is happening.",
    },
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
    sections: [
      {
        heading: "The forced liquidations",
        text: "The trigger is the same in both endings — the multiple rolls over. The difference is what happens to the debt behind it. In this branch the non-recourse facilities do not refinance; they are called. The SPVs go into liquidation, and the assets they hold — turbines, switch capacity, data centers priced at 95× — come to market at once, into a market that has already stopped buying at 95×.",
      },
      {
        heading: "The contagion",
        text: "The unwind moves downstream: GPU spot, which had been carrying the capex curve, falls by more than half as data centers go dark or idle; the REITs, which had carried the data-center capex, mark down with them. The IG spread on the infrastructure names, the first indicator to move, is the last to settle — because there is still debt to be called.",
      },
      {
        heading: "The long winter",
        text: "By mid-2028 the sector is down roughly 40% from peak in market cap, the multiple has collapsed, and a meaningful share of the build is idle. The work continues — smaller, less levered, more focused — but the 18-month rule is dead, and the next frontier run is years away, not quarters. The horizon still extends; the capital has gone elsewhere.",
      },
    ],
    callout: {
      tone: "danger",
      label: "The crash",
      text: "The authors' modal scenario at the branch — the one that happens if you do nothing. 61% probability. It is not caused by a new bad piece of news; it is caused by the structure of the debt that was built at the peak.",
    },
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
