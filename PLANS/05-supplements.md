# Phase 5 — Research Supplements

Depends on: 02 (ChartFrame + design tokens). Next: 06 (QA); can run parallel with 03/04.

## Scope
`/research` index page + five supplement pages, each with its charts (S1–S5).
These are standalone pages: no side panel, no branch/endings — just intro + charts +
a short "what this means for the scenario" note tying back to the main story.

## Shared pattern (all five pages)
- h1 title + one-paragraph intro (what the forecast covers)
- One or more charts inside `ChartFrame` (consistent with main page)
- "Implications" callout (F6, muted) — 2–3 sentences linking to main scenario
- Footnotes (F7) where relevant
- Back-to-index breadcrumb → `/research`

## `/research` index
- h1 "Research & Forecasts"
- 5 cards (2-col grid, mobile 1-col): title, 1–2 sentence blurb, chart-type icon,
  "Read →" link; cards in order: compute / timelines / takeoff / goals / security

## S1 — `/research/compute-forecast`
- Intro: how compute scaled and where it's concentrated
- Charts:
  - [ ] Training compute line (10^FLOP vs date, Lattice-3/4/Atlas-1 points annotated)
  - [ ] H100e-equivalent fleet by company — stacked bar, 2024 vs 2027
        (OpenLattice / DeepPine / VektorAI / HelioCompute / DataForge / rest)
  - [ ] Power draw area chart (GW, 2024→2027, →380 GW)
  - [ ] Capex vs revenue dual line (reuse C6 data)
- Data: `supplements/compute.ts`

## S2 — `/research/timelines-forecast`
- Intro: time-horizon and probability of scenarios
- Charts:
  - [ ] Task time horizon (reuse C4 data)
  - [ ] Three probability distributions over 2027–2030 (takeoff / plateau / crash) —
        grouped line or density curves
- Data: `supplements/timelines.ts`

## S3 — `/research/takeoff-forecast`
- Intro: why takeoff didn't compound
- Chart:
  - [ ] R&D multiplier with uncertainty band (line + area band), plateau ~2.5x by 2028
- Data: `supplements/takeoff.ts`

## S4 — `/research/ai-goals-forecast`
- Intro: what goals were being pursued and their 2027 status
- Table (no chart): 10 rows (goal, status as of 2027, notes); status chip
  (achieved / partial / stalled / abandoned)
- Data: `supplements/goals.ts`

## S5 — `/research/security-forecast`
- Intro: capability by actor over time
- Chart:
  - [ ] WSL-style capability step-line per actor (OpenLattice, DeepPine, states,
        adversary groups); flat/declining post-2026; log-ish y axis
- Data: `supplements/security.ts`

## Acceptance criteria
- All 6 routes (`/research` + 5) render with charts/tables from `src/data/`
- Each page's "Implications" callout links back to a relevant main-scenario chapter
- `npm run build` clean; charts render at mobile + desktop widths
- No ai-2027.com text/logos/images
