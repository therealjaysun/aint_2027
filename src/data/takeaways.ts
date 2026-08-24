import type { Takeaway } from "@/types";

// Key takeaways for ain't 2027 (master plan §9) — rendered on "/" and /summary.

export const takeaways: Takeaway[] = [
  {
    id: "t1",
    n: 1,
    title: "The bottleneck was power, not chips",
    confidence: "high",
    body: "GPU supply was never the binding constraint in this scenario; interconnection and grid access were. By 2026 the marginal dollar of capex bought switch capacity and turbines, not accelerators — which is why the unwind hit the network-builders first.",
    cite: ["S5", "S1"],
  },
  {
    id: "t2",
    n: 2,
    title: "Capex grew 4.5× while revenue grew 3.5×",
    confidence: "high",
    body: "Over three years, AI capex went from $0.78T to a $2.9T peak run-rate while AI revenue went from $0.09T to $0.34T. The gap — the scissors — is the single number that tells you where the unwind will start.",
    cite: ["S1", "S3"],
  },
  {
    id: "t3",
    n: 3,
    title: "Compute concentration was the real risk",
    confidence: "high",
    body: "By late 2026, two labs accounted for ~60% of frontier training compute, and one region (CDZ) for ~50% of China's. Concentration is what turned a multiple correction into a liquidity event: there was no second bidder for the same machines.",
    cite: ["S5", "S6"],
  },
  {
    id: "t4",
    n: 4,
    title: "Revenue quality deteriorated even as revenue grew",
    confidence: "medium",
    body: "AI revenue kept compounding, but the share of it that was net-new work — rather than internalization or data-generation spend — fell from ~40% to ~18% over the period. Growth and quality were moving in opposite directions, and the market only noticed at the peak.",
    cite: ["S1", "S2"],
  },
  {
    id: "t5",
    n: 5,
    title: "The credit structure turned the correction into a crash",
    confidence: "medium",
    body: "Roughly a third of the build was debt-financed, much of it in non-recourse SPVs that could not be refinanced at peak multiples. When EV/revenue rolled over from 95×, those facilities stopped rolling over — and the unwind stopped being an equity event.",
    cite: ["S4", "S5"],
  },
  {
    id: "t6",
    n: 6,
    title: "Task-horizon growth was the one number that never disappointed",
    confidence: "high",
    body: "Median task horizon went from 15 minutes in 2024 to just under 5 hours by April 2027 — an order of magnitude in three years. It was also the first series to flatten, which is why the authors track it as the leading indicator at the branch.",
    cite: ["S6", "S3"],
  },
  {
    id: "t7",
    n: 7,
    title: "The branch was already visible in August 2026",
    confidence: "medium",
    body: "The three branch indicators — IG spread, REIT index, GPU spot — all turned at the same time, eight months before either ending played out. A scenario is only useful if its branch is visible from the data; this one is.",
    cite: ["S4", "S5"],
  },
  {
    id: "t8",
    n: 8,
    title: "Both endings share the same first six months",
    confidence: "high",
    body: "Ending A and Ending B diverge only after the April 2027 branch; everything before it is identical. The value of the scenario is not in picking an ending — it is in the checklist that tells you, in real time, which one is happening.",
    cite: ["S1", "S3"],
  },
];
