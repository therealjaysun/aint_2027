// The six main-scenario chapters for "/" (master plan §5).
// Each chapter is a self-contained section of the flagship page: header
// (kicker via number/asOf), prose, flagship charts, stat cards, and callouts.

import type { Chapter } from "@/types";

export const chapters: Chapter[] = [
  {
    id: "c1",
    number: 1,
    title: "The Golden Age of Compute",
    subtitle: "When a genuine step-change meets capital that can't tell where to stop.",
    asOf: "Mid 2025",
    blocks: [
      {
        kind: "prose",
        text: "It started the way every infrastructure boom starts: a genuine step-change in capability, and a capital response that could not tell where to stop. In the winter of 2024, OpenLattice's Lattice-3 trained on 1.2×10²⁸ FLOP — a number that, two years earlier, would have been dismissed as a typo.",
        cite: ["S1"],
      },
      {
        kind: "prose",
        text: "The market read this as the beginning of a trend rather than the end of a cycle. Within eighteen months, every major lab had committed to a next-generation run, and every major bank had re-underwritten its infrastructure desk around a single assumption: the frontier would keep moving by an order of magnitude, every eighteen months, forever.",
      },
      {
        kind: "chart",
        chart: {
          id: "fig-c1",
          chart: "computeDots",
          title: "The frontier: training compute by model",
          note: "Dot size = share of total 2025–26 frontier training compute; the rest was other frontier runs. Log scale.",
          sources: ["S1"],
        },
      },
      {
        kind: "callout",
        tone: "info",
        label: "The 18-month rule",
        text: "Every lab in this scenario operated on an implicit 18-month cadence: each generation, a 10× training budget. The rule worked exactly as long as capability growth outpaced capital cost — and the first visible sign that it had stopped is in chapter 5.",
      },
    ],
    next: { label: "Scaling without an end in sight", href: "#c2" },
  },

  {
    id: "c2",
    number: 2,
    title: "Scaling Without an End in Sight",
    subtitle: "When a step-change is repeated, it stops being news — and starts being a plan.",
    asOf: "Late 2025",
    blocks: [
      {
        kind: "prose",
        text: "By the end of 2025, the step-change had become a schedule. Lattice-4 trained on 3.5×10²⁸ FLOP in June, and the follow-on runs were already being booked against switch capacity that did not exist yet.",
        cite: ["S1"],
      },
      {
        kind: "prose",
        text: "The binding constraint had quietly moved from silicon to the grid and to interconnection. The accelerators were being manufactured; what was scarce was the power to run them and the bandwidth to move their data. This is the point at which the build stopped being a compute story and became a utilities story — and the point at which the first credit structures began to appear.",
      },
      {
        kind: "chart",
        chart: {
          id: "fig-c2",
          chart: "chinaCompute",
          title: "China's build: training compute by region",
          note: "CDZ share of the total: 12% (2024) → 51% (April 2027).",
          sources: ["S2"],
        },
      },
      {
        kind: "chart",
        chart: {
          id: "fig-c3",
          chart: "computeAllocation",
          title: "Where the compute actually went",
          note: "Allocation of committed frontier compute, 2024 vs 2027.",
          sources: ["S1", "S3"],
        },
      },
      {
        kind: "callout",
        tone: "warning",
        label: "Power, not chips",
        text: "The bottleneck was never the accelerator. By 2025 the marginal dollar of capex bought switch capacity, turbines, and grid interconnect — not silicon. The unwind, when it came, would follow that same path in reverse.",
      },
    ],
    next: { label: "The revenue question", href: "#c3" },
  },

  {
    id: "c3",
    number: 3,
    title: "The Revenue Question",
    subtitle: "Both curves were climbing; the question was never whether revenue would grow, but how much of it was real.",
    asOf: "Early 2026",
    blocks: [
      {
        kind: "prose",
        text: "The uncomfortable question of 2026 was never 'will there be revenue?' — the revenue was compounding. It was 'how much of it is net-new work, and how much is the industry buying its own compute back?' By early 2026, the share of AI revenue that was net-new economic work — rather than internalization or data-generation spend — had fallen to under half.",
        cite: ["S2"],
      },
      {
        kind: "prose",
        text: "The industry had three ways to answer the question, and it used all of them: it priced the frontier at what customers said they would pay, it booked internalization spend as revenue, and it discounted data-generation spend as a customer. All three were defensible in isolation. Together, they were a multiple.",
      },
      {
        kind: "stats",
        period: "early-2026",
        label: "The numbers, early 2026",
      },
      {
        kind: "chart",
        chart: {
          id: "fig-c6-intro",
          chart: "capexScissors",
          title: "The scissors begin to open",
          note: "Capex vs revenue, 2024 → late 2025. Full series in chapter 6.",
          variant: "intro",
          sources: ["S1", "S2"],
        },
      },
    ],
    next: { label: "Momentum and bubble", href: "#c4" },
  },

  {
    id: "c4",
    number: 4,
    title: "Momentum and Bubble",
    subtitle: "The multiple did the work the revenue hadn't yet done.",
    asOf: "Mid 2026",
    blocks: [
      {
        kind: "prose",
        text: "Mid-2026 is the period this scenario exists to describe: the moment when the multiple, not the revenue, did the work. Sector EV/revenue went from 47× to 78× in eighteen months, and the capex curve bent sharply upward behind it.",
        cite: ["S4"],
      },
      {
        kind: "prose",
        text: "What made it a bubble was not the level of the multiple but its decoupling from the one number that had been honest all along: the scissors. Both curves were compounding at 90% or more a year and looked fine on their own. The gap between them — nearly four times what it had been at the start of 2024 — was the story.",
      },
      {
        kind: "chart",
        chart: {
          id: "fig-c7",
          chart: "bubble",
          title: "The bubble: market cap vs EV/revenue",
          note: "Peak at 95×, August 2026. The dashed line marks the peak.",
          sources: ["S4"],
        },
      },
      {
        kind: "chart",
        chart: {
          id: "fig-c8-intro",
          chart: "crashIndicators",
          title: "The three branch indicators, pre-peak",
          note: "IG spread, REIT index, and GPU spot, 2025 → the peak. Full series in chapter 6.",
          variant: "intro",
          sources: ["S4", "S5"],
        },
      },
      {
        kind: "callout",
        tone: "info",
        label: "The credit question",
        text: "By mid-2026, roughly a third of the build was debt-financed, much of it in non-recourse SPVs sized against peak multiples. A correction in the multiple would not be an equity event; it would be a refinancing event. The structure of the unwind was being decided here.",
      },
    ],
    next: { label: "Peak euphoria: Atlas-1", href: "#c5" },
  },

  {
    id: "c5",
    number: 5,
    title: "Peak Euphoria: Atlas-1",
    subtitle: "The biggest run in history, shipped on schedule, at the worst possible moment.",
    asOf: "Late 2026",
    blocks: [
      {
        kind: "prose",
        text: "Atlas-1 was the event of the cycle: the first 2.1×10³⁰ FLOP frontier run, shipped on schedule in September 2026, and good enough that the 18-month rule was quietly retired on the same day.",
        cite: ["S1"],
      },
      {
        kind: "prose",
        text: "It was also, in hindsight, the last good news the market was going to get. The model's capabilities were real — the task horizon kept extending, just more slowly — but the capital that had built it had already priced in three more generations of 10× that the physics of power and interconnection could no longer support. The peak multiple, 95×, landed in the same quarter.",
      },
      {
        kind: "chart",
        chart: {
          id: "fig-c4",
          chart: "timeHorizon",
          title: "Task horizon: the one honest number",
          note: "Median task horizon, 2023 → April 2027. The band marks the plateau.",
          sources: ["S3"],
        },
      },
      {
        kind: "stats",
        period: "late-2026",
        label: "Peak: the numbers, late 2026",
      },
      {
        kind: "quote",
        text: "We priced the run on the strength of the model and on the weakness of the alternative. By August, there was no alternative anyone would fund at that price.",
        label: "OpenLattice CFO, earnings call, August 2026",
      },
    ],
    next: { label: "The stumble", href: "#c6" },
  },

  {
    id: "c6",
    number: 6,
    title: "The Stumble",
    subtitle: "Eight months of data, three indicators, and the point where the story splits in two.",
    asOf: "Early 2027 → April 2027",
    blocks: [
      {
        kind: "prose",
        text: "The stumble did not announce itself. It was visible only in the data that had been honest all along: the scissors, which had been opening since 2024, finally opened past the point where the multiple could carry the gap.",
        cite: ["S1", "S2"],
      },
      {
        kind: "prose",
        text: "The sequence was mechanical. EV/revenue rolled over from 95× in August; the non-recourse facilities stopped rolling over behind it; and the two indicators that had been tracking the build all along — the IG spread on the infrastructure names and the spot price of the compute itself — steepened at the same time, eight months before either ending played out.",
      },
      {
        kind: "chart",
        chart: {
          id: "fig-c6-scissors",
          chart: "capexScissors",
          title: "The scissors, full series",
          note: "Capex vs revenue, 2024 → the branch. The gap the multiple could no longer carry.",
          variant: "full",
          sources: ["S1", "S2"],
        },
      },
      {
        kind: "chart",
        chart: {
          id: "fig-c8-full",
          chart: "crashIndicators",
          title: "The three branch indicators",
          note: "Through the branch, April 2027. Only the REIT index turned; the spread and the spot price steepened.",
          variant: "full",
          sources: ["S4", "S5"],
        },
      },
      {
        kind: "stats",
        period: "apr-2027",
        label: "The branch: the numbers, April 2027",
      },
      {
        kind: "chart",
        chart: {
          id: "fig-c5",
          chart: "scenarioProb",
          title: "The authors' posterior at the branch",
          note: "Subjective probabilities, April 2027.",
          sources: ["S5"],
        },
      },
      {
        kind: "callout",
        tone: "warning",
        label: "The branch is visible",
        text: "These three indicators — IG spread, REIT index, GPU spot — are the checklist. Once the index falls, the spread widens, and the spot price slides in the same quarter, you already know which ending is happening. The only thing left to decide is how fast to act.",
      },
    ],
    next: { label: "The branch, April 2027", href: "#branch" },
  },
];
