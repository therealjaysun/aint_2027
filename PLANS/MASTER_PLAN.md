# ain't 2027 — Master Plan

Version 1.0 · 2026-08-22 · Status: locked, awaiting implementation (no code yet)

## 1. Vision

An interactive scenario website in the style and feature-set of ai-2027.com, but with the
variant story: instead of an explosive AGI takeoff, the AI industry hits a speculative
bubble and crashes. Built as a single primary scenario page plus supporting pages
(summary, five research supplements, about, footnotes). All copy is original placeholder
prose in the same register (dry, first-person-plural, research-voiced). All visualizations
reproduce the original's *feature types* with original data and original branding.

## 2. Locked decisions (user-approved)

| # | Decision | Choice |
|---|----------|--------|
| 1 | Branding | **ain't 2027** — tagline "The AI bubble burst scenario". Fictional publisher: The Ledger Institute |
| 2 | Endings | **Two branch endings**: A "Soft Landing" (blue) vs B "The Crash" (red) |
| 3 | Supplements | **All five** research pages, each with charts (compute, timelines, takeoff, goals, security) |
| 4 | Languages | **EN only**; /es /fr /it stubbed as "coming soon"; i18n seams in place |

## 3. Content & IP policy

- Do NOT copy ai-2027.com's text, logos, or images verbatim.
- Do reproduce: layout structure, feature types, chart types, and conventions (foreword
  block, Q&A accordion, dated chapters, expandable callouts, footnotes, key-metric cards,
  scroll-linked side panel, milestone timeline, branch-point endings).
- All narrative, data, names, and companies are original fiction:
  - **OpenLattice** (US frontier lab), **DeepPine** (Chinese collective),
    **CDZ** = "Central DeepPine Zone"
  - Models: **Lattice-3** (1.2e28 FLOP) → **Lattice-4** (3.5e28) → **Atlas-1** (2.1e30)
  - Publisher: The Ledger Institute; authors D. Okafor, M. Lindqvist, R. Tanaka, A. Marsh
- Every name and number lives in `src/data/` so content can be swapped without touching UI.

## 4. Route map

| Route | Page | Content |
|-------|------|---------|
| `/` | Main scenario | Foreword, accordion, 6 setup chapters, branch point, 2 endings, takeaways, charts C1–C8, side panel |
| `/summary` | Summary | Milestone timeline C9 + short per-milestone summaries, condensed takeaways |
| `/research` | Supplements index | Cards linking to the five supplements, one-paragraph blurbs |
| `/research/compute-forecast` | S1 | Training compute line; H100e-fleet stacked bar; power area; capex-vs-revenue dual line |
| `/research/timelines-forecast` | S2 | Time-horizon chart (reuse C4); three probability distributions (takeoff / plateau / crash) |
| `/research/takeoff-forecast` | S3 | R&D multiplier with uncertainty band — plateaus ~2.5x by 2028 instead of compounding |
| `/research/ai-goals-forecast` | S4 | Hypothesis table (goal, 2027 status, notes) — table, no chart |
| `/research/security-forecast` | S5 | WSL-style capability step-line by actor (OpenLattice, DeepPine, states, adversary groups) — flat/declining post-2026 |
| `/about` | About | Mission, team, contacts, tabs (Team / Contacts / Changelog) |
| `/footnotes` | Footnotes | All footnotes grouped by page |
| `/es` `/fr` `/it` | Stubs | "Translation coming soon" + language selector stubs |

## 5. Design system

- Fonts (next/font): **Source Serif 4** (body/headings), **Inter** (UI, numbers, labels)
- Palette: paper `#FAF8F4` (bg), ink `#1A1A18` (text), muted `#6B6860`, rule `#E5E1D8`;
  accents: blue `#2563EB` (soft landing), red `#DC2626` (crash), amber `#D97706` (branch/warning);
  8-color muted categorical palette for chart series
- Layout: ~72ch reading column; full-width chart wrapper ~960px; sticky right side panel
  ~280px at ≥lg breakpoint
- Type scale: h1 32/40 serif · h2 24/32 · h3 18/26 · body 16/28 · small 13/18 tabular nums
- Tone: dry, first-person-plural, dated section headers, superscript footnotes

## 6. Feature inventory (F1–F14)

| ID | Feature | Notes |
|----|---------|-------|
| F1 | Sticky header | Wordmark "ain't 2027", nav (Scenario / Summary / Research / About), language selector |
| F2 | Footer | Section links, publisher credit, "fictional scenario" disclaimer |
| F3 | Foreword block | Scenario date (April 2027), PDF / Listen / Watch buttons, author line, epigraph |
| F4 | Accordion | 4 Q&As: What is this? / How did we write it? / Why is it valuable? / Who are you? |
| F5 | Dated chapters | h2 date + title, prose blocks |
| F6 | Callout / expandable box | Left-accent border, "Expand" disclosure |
| F7 | Footnotes system | Superscripts → `/footnotes#id`; data in `footnotes.ts` |
| F8 | Key-metrics stat cards | 6-card grid, big number + caption, per-period values |
| F9 | Scroll-linked side panel | IntersectionObserver: active chapter → period metrics + sparkline + TOC |
| F10 | Branch point + endings | Two color-coded ending blocks (blue/red), reader picks which to read, "back to branch" link |
| F11 | PDF export | Print stylesheet + `window.print()` |
| F12 | Listen | Modal audio-player stub (disabled, "coming soon") |
| F13 | Watch | External-link stub |
| F14 | Language selector | Dropdown: EN active; ES/FR/IT disabled → stub routes |

## 7. Chart inventory

Main page:

| ID | Chart | Type | Data |
|----|-------|------|------|
| C1 | Training compute | Dot grid, log scale | Lattice-3 1.2e28 → Lattice-4 3.5e28 → Atlas-1 2.1e30 |
| C2 | China compute centralization | Stacked area w/ time cursor | Rest of China / Rest of DeepPine / CDZ; CDZ share 12%→38%→51% |
| C3 | Compute allocation 2024 vs 2027 | Paired stacked bars | research / training / data-gen / deployment; 2027 skews to training (52%) |
| C4 | Task time horizon | Log-x line | 1 min (2023) → 4.2 h (2026) → 4.8 h (2027) — the plateau |
| C5 | Scenario probabilities | Distribution bars | P(takeoff ≤2027)=8%, P(crash)=61%, P(soft landing)=31% |
| C6 | Capex vs revenue "scissors" | Dual line | Capex $0.5T→$2.9T; revenue $0.06T→$0.34T (2024→2027) |
| C7 | Bubble: market cap vs multiple | Dual-axis line | Cap $2.1T→$8.9T (peak late 2026) → branch; EV/rev 25x→95x |
| C8 | Crash indicators | 3-panel line | IG credit spread 120→640 bps; datacenter REIT idx 100→62; GPU spot $3.10→$0.95/hr |

Summary page:

| ID | Chart | Type | Data |
|----|-------|------|------|
| C9 | Milestone timeline | Hand-rolled horizontal SVG, 2025→2028, 10 nodes, multiplier chips, branch fork, color-coded endings | See §8 milestones |

Supplements:

| ID | Page | Charts |
|----|------|--------|
| S1 | compute-forecast | Training compute line; H100e fleet by company stacked bar; power area (→380 GW); capex vs revenue dual line |
| S2 | timelines-forecast | Reuse C4; three distributions over 2027–2030 (takeoff / plateau / crash) |
| S3 | takeoff-forecast | R&D multiplier with uncertainty band, plateau ~2.5x by 2028 |
| S4 | ai-goals-forecast | 10-row hypothesis table (no chart) |
| S5 | security-forecast | Capability step-line by actor, flat/declining post-2026 |

## 8. Narrative skeleton (placeholder prose written per phase)

Setup chapters:

1. "The Golden Age of Compute" (mid 2025) — capex machine, chips, datacenter belts; introduces C1, C6
2. "Scaling Without an End in Sight" (late 2025) — compute growth, H100e fleet, power draw; C2, C3
3. "The Revenue Question" (early 2026) — first capex/revenue divergence; C6, C7
4. "Momentum and Bubble" (mid 2026) — multiples, credit, REIT financing; C7, C8 intro
5. "Peak Euphoria: Atlas-1" (late 2026) — Atlas-1 ships at 10^30 FLOP; Meridian superagent demo; C4 plateau revealed, C5
6. "The Stumble" (early 2027) — Meridian misses revenue targets, first defaults, spreads widen; C8
7. **Branch point** (April 2027) — F10

Endings:

- **A "Soft Landing"** (blue): orderly H2 2027 deleveraging, consolidation to three labs, sustainable AI core ≈ 15% of peak capex
- **B "The Crash"** (red): OpenLattice debt default (Aug 2027), GPU scrapping, sector cap −52%, recession spillover, industry core reconstitutes by 2028

Takeaways (8): the capex/revenue scissors; revenue lag as leading indicator; the time-horizon
plateau deflates the takeoff narrative; compute centralization concentrates risk; multiples
( not capability) priced the market; credit was the transmission channel of the bust;
deleveraging quality (balance sheets vs leverage) determined which ending; a sustainable core
survives at ~15% of peak capex.

Milestones (for C9): Jan 2025 Lattice-3 ships (1.2e28) · Jun 2025 Lattice-4 (3.5e28) ·
Nov 2025 HelioCompute IPO (sector cap $3.4T) · Mar 2026 Atlas-1 announced (10^30 target) ·
Aug 2026 peak euphoria (cap $8.9T, 95x) · Dec 2026 first mid-tier datacenter defaults ·
Apr 2027 BRANCH (Meridian miss, spreads widen) · ending fork: H2 2027 soft landing (cap
$8.1T) / Aug 2027 crash (cap $4.3T) · Dec 2028 both converge on sustainable baseline.

## 9. Placeholder data appendix

All values below are the single source of truth, defined in `src/data/`:

- Companies: OpenLattice, DeepPine, VektorAI, HelioCompute, DataForge, "rest of market"
- Authors: D. Okafor, M. Lindqvist, R. Tanaka, A. Marsh
- Publisher: The Ledger Institute (fictional); contact hello@ledger.example (fictional domain)
- Footnotes: 18 total across pages, in `footnotes.ts`
- Key metrics (6 cards, values per period in `metrics.ts`):
  1. Frontier training compute (FLOP): 1.2e28 (2025) → 2.1e30 (2027)
  2. Annual AI capex: $0.5T (2024) → $2.9T (2027)
  3. Cumulative AI sector revenue: $0.06T (2024) → $0.34T (2027), ≈ 12% of capex
  4. Sector valuation / revenue multiple: 25x (2024) → 95x (peak)
  5. Frontier datacenter power: 60 GW (2024) → 380 GW (2027)
  6. Median task time horizon (METR-style): 1 min (2023) → 4.2 h (2026) → 4.8 h (2027)

## 10. Tech stack & file layout

- Next.js (App Router) + TypeScript, Tailwind CSS, Recharts (C1–C8, S1–S5 line/area/bar;
  C9 hand-rolled SVG), next/font (Source Serif 4 + Inter), lucide-react icons
- Content as typed TS data modules (no CMS)

```
src/
  app/
    layout.tsx  globals.css
    page.tsx  summary/page.tsx  footnotes/page.tsx  about/page.tsx
    research/page.tsx
    research/compute-forecast/page.tsx  research/timelines-forecast/page.tsx
    research/takeoff-forecast/page.tsx  research/ai-goals-forecast/page.tsx
    research/security-forecast/page.tsx
    es/page.tsx  fr/page.tsx  it/page.tsx
  components/
    layout/     Header  Footer  SidePanel
    scenario/   Foreword  Accordion  Chapter  Callout  StatCards  BranchPoint  Ending  Takeaways
    charts/     ComputeDots  ChinaCompute  ComputeAllocation  TimeHorizon  ScenarioProb  CapexScissors  Bubble  CrashIndicators  MilestoneTimeline
    research/   ResearchIndex  + S1–S5 chart components
    media/      PdfButton  ListenModal  WatchLink  LanguageSelector
  data/
    site.ts  metrics.ts  timeline.ts  footnotes.ts
    supplements/ compute.ts  timelines.ts  takeoff.ts  goals.ts  security.ts
  lib/
    utils.ts  print.ts  i18n.ts (stub)
```

## 11. Phase index

| Phase | Doc | Depends on | Scope |
|-------|-----|-----------|-------|
| 1 | `01-scaffold.md` | — | Repo setup, configs, design tokens, all routes stubbed, typed data layer |
| 2 | `02-core-components.md` | 1 | Chrome + all primitives F1–F14 (no scenario charts) |
| 3 | `03-main-scenario.md` | 2 | Main page: chapters, branch, endings, takeaways, C1–C8, side-panel wiring |
| 4 | `04-summary.md` | 3 | /summary + C9 milestone timeline |
| 5 | `05-supplements.md` | 2 | /research index + five supplement pages + S1–S5 |
| 6 | `06-about-footnotes-qa.md` | 3,4,5 | /about, /footnotes, language stubs, PDF/print, listen/watch stubs, final QA |

Phases 4 and 5 can run in parallel once 3 (or at least 2) is complete.

## 12. Definition of done

- `npm run dev` renders all 12 routes without errors; `npm run build` clean
- All features F1–F14 present and interactive
- All charts C1–C9 and S1–S5 render from `src/data/` values
- Side panel updates on scroll across all 6 setup chapters, branch, and both endings
- Print stylesheet produces a readable PDF of the main scenario
- No ai-2027.com text, logos, or images anywhere; every name/number traceable to `src/data/`
- Manual QA checklist in `06` passes
