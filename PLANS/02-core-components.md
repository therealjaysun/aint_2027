# Phase 2 — Core Components

Depends on: 01. Next: 03 (main scenario), 05 (supplements, can start here).

## Scope
All layout chrome and reusable primitives (F1–F14 minus scenario charts). No scenario
content assembled yet; components accept props and are demoed with `src/data/` values.

## Components

### layout/
- [ ] **F1 Header** — sticky, paper bg + rule bottom border; wordmark "ain't 2027" (serif,
      apostrophe-styled); nav links: Scenario / Summary / Research / About (active state
      amber underline); right: language selector (F14). Mobile: collapsible menu.
- [ ] **F2 Footer** — 3 columns: nav links; publisher (The Ledger Institute, fictional
      scenario disclaimer, "hello@ledger.example"); legal/footnotes links.
- [ ] **SidePanel** — sticky right column (≥lg, 280px, hidden below):
      - active section title (updates via IntersectionObserver on chapter anchors)
      - mini sparkline of the period's lead metric (from `metrics.ts`)
      - 6 stat mini-rows (value + delta vs previous period, tabular nums)
      - TOC list of all chapters/endings, active highlighted
      - `useActiveSection(ids)` hook in `src/lib/`
- [ ] **F14 LanguageSelector** — dropdown (EN active; ES/FR/IT greyed, tooltip
      "coming soon", links to stub routes)

### scenario/ (primitives)
- [ ] **F3 Foreword** — block: scenario date line ("April 2027 — The Ledger Institute"),
      epigraph (italic serif, indented), 2–3 prose paragraphs, author line,
      action row: PdfButton / ListenModal trigger / WatchLink
- [ ] **F4 Accordion** — 4 items (What is this? / How did we write it? / Why is it valuable? /
      Who are you?); single-open behavior, chevron rotate, content in `site.ts`
- [ ] **F5 Chapter** — `<article>`: h2 date (small caps, muted) + title (serif);
      prose sections; renders children (charts, callouts, stat cards) in order;
      id anchor for side panel
- [ ] **F6 Callout** — box with left accent border (variant: info/muted/warning),
      optional "Expand" disclosure (collapsed by default, smooth height)
- [ ] **F7 Footnote** — `<Footnote id>` superscript link → `/footnotes#id`;
      FootnoteGroup for page-level rendering
- [ ] **F8 StatCards** — 6-card grid (2×3, mobile 1-col): big number (tabular), label,
      small caption; props: `period` from `metrics.ts`
- [ ] **F10 BranchPoint** — "Where it splits" divider: centered, amber, two labeled
      buttons/links: "A — Soft Landing (blue)" / "B — The Crash (red)", each linking
      to its ending anchor
- [ ] **Ending** — wrapper for an ending chapter: colored top border (blue/red), label
      chip ("Ending A — Soft Landing"), "back to branch" link at top and bottom;
      mutually independent (both render on page)
- [ ] **Takeaways** — numbered list of 8 (from `takeaways.ts`), each h3 + short body,
      left number badge

### media/
- [ ] **F11 PdfButton** — "Read as PDF" → `window.print()`; icon lucide `printer`
- [ ] **F12 ListenModal** — opens modal: audio player UI (waveform bars, play/pause,
      progress) all disabled, badge "Audio coming soon"; close button
- [ ] **F13 WatchLink** — link with lucide `play` icon, `href="#"`, tooltip
      "Video coming soon"

## Wiring
- Root `layout.tsx` composes Header + Footer; `globals.css` gets print styles (Phase 6)
- Shared chart primitives: `ChartFrame` (title, source line, legend row) used by all
  Recharts components so Phase 3–5 charts stay consistent

## Acceptance criteria
- Each primitive renders standalone in a dev test route (e.g., `/` stub lists them)
- SidePanel tracks scroll on a page with ≥6 dummy chapter anchors
- Accordion single-open; callouts expand/collapse; modal opens/closes; language dropdown works
- `npm run build` clean; no console errors
