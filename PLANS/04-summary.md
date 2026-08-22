# Phase 4 — Summary Page

Depends on: 03 (reuses ChartFrame, data, design). Next: 06 (QA); 05 can run in parallel.

## Scope
`/summary`: condensed version of the main scenario — milestone timeline (C9) plus
short per-milestone summaries and a condensed takeaway list.

## Page structure
1. Title + one-paragraph intro (what the scenario is, link to full scenario)
2. **C9 MilestoneTimeline** (hand-rolled SVG, full-width ~960px, responsive)
3. Per-milestone summary cards (10): date chip, title, 2–3 sentence summary,
   kind icon (model / ip / event / branch / ending)
4. Condensed takeaways (top 3 of the 8, with link to full page)
5. CTA row: "Read the full scenario" → `/`

## C9 MilestoneTimeline (SVG, hand-rolled)
- Horizontal axis 2025 → 2028, tick marks per quarter
- 10 nodes positioned by date, staggered above/below the line
- Each node: circle (kind-colored), date label, short title, multiplier chip
  (e.g., "×3 compute") for model launches
- **Branch fork** at Apr 2027: line splits into two
  - Upper path (blue) → "Soft Landing" ending node (Dec 2028)
  - Lower path (red) → "The Crash" ending node (Dec 2028)
- Both paths converge at a shared "sustainable baseline" endpoint node
- Interactive: hover node → tooltip (from `timeline.ts`); click → scroll to its
  summary card below
- Data: `src/data/timeline.ts` (all nodes, fork, endings, convergence)
- Responsive: below md, collapse to a vertical timeline (same data, flex column)

## Milestone summary cards (10)
From `timeline.ts`, each:
- date chip (e.g., "Jan 2025")
- title (e.g., "Lattice-3 ships")
- 2–3 sentence original summary
- kind icon + color
- branch/end nodes use blue/red accent

## Acceptance criteria
- `/summary` renders timeline + 10 cards + 3 takeaways
- C9 SVG renders correctly at desktop (horizontal) and mobile (vertical) widths
- Node hover shows tooltip; click scrolls to matching card
- Branch fork visually splits into blue (upper) and red (lower) paths, converging at end
- All text traceable to `src/data/timeline.ts`
- `npm run build` clean
