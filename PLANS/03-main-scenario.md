# Phase 3 — Main Scenario Page

Depends on: 02. Next: 04 (summary), 05 (supplements, parallel).

## Scope
The flagship `/` page: full narrative with all 8 main charts and the scroll-linked
side panel. This is the fidelity-critical page.

## Page structure (top → bottom)
1. F14 language selector already in header
2. F3 Foreword (date "April 2027", epigraph, authors, PDF/Listen/Watch)
3. F4 Accordion (4 Q&As)
4. F8 StatCards for period "2024" (baseline)
5. **Chapter 1** "The Golden Age of Compute" (mid 2025)
   - prose: capex machine, HelioCompute IPO, datacenter belts
   - C1 ComputeDots · C6 CapexScissors (intro, 2024–2025 portion)
   - F6 callout: "What would 10^28 FLOP even do?" (expandable)
6. **Chapter 2** "Scaling Without an End in Sight" (late 2025)
   - prose: Lattice-4, H100e fleet, power draw
   - C2 ChinaCompute · C3 ComputeAllocation
7. **Chapter 3** "The Revenue Question" (early 2026)
   - prose: capex/revenue divergence
   - C6 CapexScissors (full series) · C7 Bubble (intro)
   - F8 StatCards period "early 2026"
8. **Chapter 4** "Momentum and Bubble" (mid 2026)
   - prose: 95x multiples, credit, REIT financing
   - C7 Bubble · C8 CrashIndicators (intro, pre-crash panel)
9. **Chapter 5** "Peak Euphoria: Atlas-1" (late 2026)
   - prose: Atlas-1 at 2.1e30, Meridian superagent demo, hype peak
   - C4 TimeHorizon (plateau visible) · C5 ScenarioProb
   - F8 StatCards period "late 2026"
10. **Chapter 6** "The Stumble" (early 2027)
    - prose: Meridian misses targets, first defaults, spreads widen
    - C8 CrashIndicators (full, through Apr 2027)
    - F8 StatCards period "Apr 2027" (branch point values)
11. **F10 BranchPoint** (April 2027)
12. **Ending A** "Soft Landing" (blue) — 3 sections: deleveraging, consolidation,
    sustainable core; F6 callout; ends with "back to branch"
13. **Ending B** "The Crash" (red) — 3 sections: default, cascade, reconstitution;
    F6 callout; ends with "back to branch"
14. **Takeaways** (8, from `takeaways.ts`)
15. Footnotes: page-level group (F7)

## Charts (Recharts, inside `ChartFrame`)
- [ ] **C1 ComputeDots** — dot grid: x = log10(FLOP), y = model; dots sized by
      cost share; log axis labeled 1e28 / 1e29 / 1e30; data `supplements/compute.ts`
- [ ] **C2 ChinaCompute** — stacked area (Rest of China / Rest of DeepPine / CDZ),
      x = time 2024→2027, time cursor line at Apr 2027; legend with % values
- [ ] **C3 ComputeAllocation** — two paired 100%-stacked bars (2024 vs 2027),
      4 segments; annotations on training share 30%→52%
- [ ] **C4 TimeHorizon** — log-x line: task time vs date; annotation band "plateau"
      from 2026; reference line Apr 2027
- [ ] **C5 ScenarioProb** — horizontal bars: 3 scenario probabilities with % labels
- [ ] **C6 CapexScissors** — dual line (capex, revenue) $T, 2024→2027; gap shaded
      between lines ("the scissors")
- [ ] **C7 Bubble** — dual-axis: left = sector market cap ($T), right = EV/rev multiple (x);
      vertical dashed line at peak (Aug 2026)
- [ ] **C8 CrashIndicators** — 3 small panels side by side (credit spread bps,
      datacenter REIT index, GPU spot $/hr), all ending at Apr 2027 with a marker

All chart data from `src/data/` (no hardcoded numbers in components).

## Side panel wiring
- IntersectionObserver over all chapter/branch/ending ids
- Active section → `metrics.ts` period key → panel shows period metrics + sparkline
- Ending A active → blue accent in panel; Ending B → red accent
- Panel hidden below lg; TOC anchor links smooth-scroll

## Acceptance criteria
- `/` renders the full narrative in order; all 8 charts render from data
- Scrolling updates side panel active section, metrics, and sparkline
- Branch links jump to each ending; "back to branch" returns
- Print stylesheet (from Phase 6) can wait; but `window.print()` of this page is readable
- `npm run build` clean; Lighthouse performance ≥ 70 on main page (client-side charts OK)
