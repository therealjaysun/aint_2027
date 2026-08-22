# Phase 1 — Scaffold

Depends on: none. Next: Phase 2.

## Goals
Repo initialized and running; every route stubbed; design tokens defined; typed data layer
created with all placeholder values from MASTER_PLAN §9.

## Tasks

### Repo & config
- [ ] `npm create next-app@latest` (App Router, TS, Tailwind, ESLint, no src alias conflicts)
- [ ] Install: `recharts`, `lucide-react`
- [ ] `next/font`: register Source Serif 4 + Inter, expose as CSS vars (`--font-serif`, `--font-sans`)
- [ ] `tailwind.config.ts`: extend colors (paper `#FAF8F4`, ink `#1A1A18`, muted `#6B6860`,
      rule `#E5E1D8`, blue `#2563EB`, red `#DC2626`, amber `#D97706`), font families,
      type scale (32/40, 24/32, 18/26, 16/28, 13/18), `max-w-prose` (72ch) and `max-w-chart` (960px)
- [ ] `globals.css`: base styles (paper bg, ink text, serif body), `.reading` column,
      `.chart-wrap`, footnote sup style, `.tabnum { font-variant-numeric: tabular-nums }`
- [ ] `src/lib/utils.ts` (clsx-style `cn()`), `src/lib/print.ts`, `src/lib/i18n.ts` (language stub data)

### Routes (all stubbed with header/footer + title)
- [ ] `/` — placeholder main page
- [ ] `/summary`, `/research`, `/about`, `/footnotes`
- [ ] `/research/compute-forecast`, `/research/timelines-forecast`, `/research/takeoff-forecast`,
      `/research/ai-goals-forecast`, `/research/security-forecast`
- [ ] `/es`, `/fr`, `/it`

### Data layer (`src/data/`) — single source of truth
- [ ] `site.ts` — name, tagline, publisher, authors, nav, social/contact (fictional)
- [ ] `metrics.ts` — 6 key metrics × 4 periods (2024, mid 2025, late 2026, Apr 2027) with
      values per MASTER §9; typed `Metric { id, label, value, caption, periods: Record<Period, {value, note}> }`
- [ ] `timeline.ts` — C9 milestone nodes (date, label, multiplier, kind: model/ip/event/branch/end)
      + branch fork + ending tails (blue/red)
- [ ] `chapters.ts` — 6 setup chapters + branch + 2 endings: id, date, title, sections
      (prose paragraphs, chart refs, callouts, footnote refs, metric period key)
- [ ] `endings.ts` — ending A/B: id, label, color, summary, chapter sections, chart refs
- [ ] `footnotes.ts` — 18 entries `{ id, page, text }` grouped by page
- [ ] `takeaways.ts` — 8 takeaways (id, title, body)
- [ ] `supplements/compute.ts`, `timelines.ts`, `takeoff.ts`, `goals.ts`, `security.ts` —
      series arrays per MASTER §7 (S1: compute line, H100e fleet, power, capex/revenue;
      S2: horizon points + 3 distributions; S3: multiplier series + uncertainty band;
      S4: 10 hypothesis rows; S5: capability steps per actor)

## Types (`src/types.ts`)
`Period`, `Metric`, `Chapter`, `Ending`, `Footnote`, `Milestone`, `SeriesPoint`,
`Distribution`, `HypothesisRow`, `ActorStep`.

## Acceptance criteria
- `npm run dev` → all 12 routes render the stub shell (header/footer/title)
- `npm run build` passes
- Every number used later in the UI is reachable from `src/data/`
- Tailwind tokens usable: `bg-paper text-ink border-rule font-serif text-blue-landing` etc.
