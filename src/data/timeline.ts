import type { TimelineChapter } from "@/types";

// The burst timeline, told as chapters 0→6. Fictional dates and events that
// trace the full arc: setup → bubble → crack → fall → reckoning → aftermath →
// the two branch endings.
export const timelineChapters: TimelineChapter[] = [
  {
    id: 0,
    title: "The Setup",
    subtitle: "The golden age of compute",
    dateRange: "2024 → early 2026",
    lead: "A once-in-a-decade capability jump, met by a once-in-a-decade capital response.",
    events: [
      {
        date: "2024-06",
        label: "Lattice-3 ships",
        detail: "OpenLattice's third model family lands; capability leap redraws the market's assumptions about the pace of progress.",
        marker: "milestone",
      },
      {
        date: "2025-03",
        label: "Capex wave begins",
        detail: "Hyperscalers and sovereign funds commit to gigawatt-scale data-center builds; HelioCompute's first two campuses break ground.",
        marker: "milestone",
      },
      {
        date: "2025-11",
        label: "The index goes parabolic",
        detail: "The AI sector index triples in twelve months, outpacing even the dot-com peak's rate of rise.",
        marker: "warning",
      },
    ],
  },
  {
    id: 1,
    title: "The Bubble",
    subtitle: "Capex goes parabolic",
    dateRange: "H1 2026",
    lead: "Investment outruns evidence. Deals are signed before demand is shown.",
    events: [
      {
        date: "2026-02",
        label: "The $200B compute club",
        detail: "Five companies each sign compute commitments above $20B; supply contracts for silicon and power tighten.",
        marker: "warning",
      },
      {
        date: "2026-04",
        label: "Valuations detach",
        detail: "Forward multiples for AI names stretch to 12–15× EBITDA, decoupling from demonstrated revenue.",
        marker: "warning",
      },
      {
        date: "2026-05",
        label: "The data-center glut forms",
        detail: "Committed capacity is estimated to exceed identifiable near-term workloads by a wide margin.",
        marker: "warning",
      },
    ],
  },
  {
    id: 2,
    title: "The Crack",
    subtitle: "The first earnings miss",
    dateRange: "Jun 2026",
    lead: "One company's disappointing quarter starts the questioning that was always due.",
    events: [
      {
        date: "2026-06-04",
        label: "VektorAI misses",
        detail: "VektorAI's revenue comes in well below the street; its guidance cut is the first public admission that demand was thin.",
        marker: "event",
      },
      {
        date: "2026-06-18",
        label: "The index turns",
        detail: "After weeks of record highs, the AI index begins a sustained decline that does not recover.",
        marker: "event",
      },
      {
        date: "2026-06-30",
        label: "Analyst notes shift",
        detail: "The consensus language moves from 'inflection' to 'digestion'; downgrade season begins.",
        marker: "event",
      },
    ],
  },
  {
    id: 3,
    title: "The Fall",
    subtitle: "Capex cuts cascade",
    dateRange: "Jul → Sep 2026",
    lead: "What looked like a single miss turns out to be a sector-wide re-pricing.",
    events: [
      {
        date: "2026-07-22",
        label: "DeepPine trims capex",
        detail: "DeepPine, the largest spender, cuts its 2027 build-out by a third, citing 'revised utilization math'.",
        marker: "event",
      },
      {
        date: "2026-08-15",
        label: "Compute prices drop",
        detail: "Spot pricing for inference falls as the glut bites; the margin story that underwrote valuations frays.",
        marker: "event",
      },
      {
        date: "2026-09-09",
        label: "The layoff wave",
        detail: "Across the sector, announced headcount reductions total tens of thousands, concentrated in AI teams.",
        marker: "event",
      },
    ],
  },
  {
    id: 4,
    title: "The Reckoning",
    subtitle: "The unwind",
    dateRange: "Oct → Dec 2026",
    lead: "The assets built for a boom that did not arrive must be absorbed, written down, or sold.",
    events: [
      {
        date: "2026-10-28",
        label: "HelioCompute defers a campus",
        detail: "The largest single data-center project in the scenario is paused pending demand.",
        marker: "event",
      },
      {
        date: "2026-11-20",
        label: "Private credit takes the hit",
        detail: "Leveraged positions in AI infrastructure post the first meaningful impairments.",
        marker: "event",
      },
      {
        date: "2026-12-31",
        label: "Year closes at the lows",
        detail: "The AI index ends the year down double digits from its peak; the bubble phase is over.",
        marker: "event",
      },
    ],
  },
  {
    id: 5,
    title: "The Aftermath",
    subtitle: "Picking through the wreckage",
    dateRange: "2027",
    lead: "The shakeout separates durable businesses from the ones that merely bought capacity.",
    events: [
      {
        date: "2027-02",
        label: "The consolidation round",
        detail: "Acqui-releases of AI teams and distressed asset sales begin; several startups fold into larger firms.",
        marker: "event",
      },
      {
        date: "2027-05",
        label: "Utilization recovers",
        detail: "Remaining capacity finds real workloads; inference prices stabilize at a lower level.",
        marker: "event",
      },
      {
        date: "2027-08",
        label: "The survivors report",
        detail: "A new cohort of profitable, smaller AI companies emerges from the shakeout.",
        marker: "milestone",
      },
    ],
  },
  {
    id: 6,
    title: "Two Futures",
    subtitle: "Where the story branches",
    dateRange: "2028 and beyond",
    lead: "The same burst leads to two different worlds, depending on how the shakeout resolves.",
    events: [
      {
        date: "2028",
        label: "Branch A — The Soft Landing",
        detail: "A measured, orderly correction leaves a smaller but healthy AI economy behind.",
        marker: "milestone",
      },
      {
        date: "2028",
        label: "Branch B — The Crash",
        detail: "A sharper, debt-led unwind leaves a scarred, more cautious industry behind.",
        marker: "event",
      },
    ],
  },
];
