# Phase 6 — About, Footnotes, Media, Print & QA

Depends on: 03, 04, 05. Final phase.

## Scope
The remaining static pages (about, footnotes, language stubs), the media stubs
(listen/watch), the PDF/print stylesheet, and a final quality pass across the site.

## Pages
- [ ] **`/about`** — mission paragraph (The Ledger Institute, fictional research
      publisher of the scenario); team (4 authors with role + one-line bio);
      contacts (fictional email); tabs: Team / Contacts / Changelog (changelog =
      list of "scenario revision" dates, e.g., "v1.0 — April 2027 — initial release")
- [ ] **`/footnotes`** — all 18 footnotes from `footnotes.ts`, grouped by page
      (header per page, each footnote with anchor id + "back to top"); search box
      (client-side filter) optional
- [ ] **`/es` `/fr` `/it`** — stub: centered message "Translation coming soon",
      language selector, link back to `/`

## Media stubs (finalize F12/F13)
- [ ] **ListenModal** — wire to Foreword; waveform bars (static), play/pause disabled,
      "Audio coming soon" badge; ensure it closes and doesn't break print
- [ ] **WatchLink** — `href="#"`, tooltip "Video coming soon"; ensure no navigation on click

## Print / PDF (F11)
- [ ] `@media print` in `globals.css`: hide header/footer/side-panel/accordion-buttons/
      callout-toggle/branch-buttons; force paper bg → white, ink → black;
      show chapter date + title + body; charts render (Recharts are SVG, print OK);
      endings both shown; footnotes inlined at end; page breaks between chapters
      (`break-before`)
- [ ] PdfButton triggers `window.print()`; verify main scenario prints readably
      (test: print to PDF from browser, check readability + no broken charts)

## Final QA checklist
- [ ] All 12 routes render in `npm run dev` and in production `npm run build` output
- [ ] `npm run build` — zero errors, zero warnings (or warnings justified)
- [ ] `npm run lint` / `npm run typecheck` clean
- [ ] **Fidelity pass** vs ai-2027.com feature list (F1–F14): each feature present
      and behaves like the original's equivalent (accordion, side panel, branch,
      milestone timeline, stat cards, footnotes)
- [ ] **Data pass**: every visible number/name in the UI resolves from `src/data/`;
      grep the codebase for hardcoded numbers outside `src/data/`
- [ ] **IP pass**: search site for any ai-2027.com text, "AI Futures Project",
      "Lightcone", or their logo/image — must be zero; all branding is
      "ain't 2027" / The Ledger Institute
- [ ] **Responsive**: mobile (< md), tablet (md), desktop (lg) — side panel hidden
      on mobile, accordion/timeline/tables usable, no horizontal overflow
- [ ] **Accessibility**: semantic headings (h1→h2→h3), alt text on charts
      (descriptive `title`/`aria-label`), focus states on interactive, color
      contrast (blue/red on paper ≥ 4.5:1 for text)
- [ ] **Performance**: main page Lighthouse ≥ 70 (performance), no layout shift
      (reserve chart heights)
- [ ] **Print**: main scenario prints as a readable PDF (chapters, charts, endings,
      footnotes)
- [ ] **Cross-links**: header nav, footer, breadcrumbs, "back to branch",
      "read full scenario", footnote anchors, language selector all resolve

## Sign-off
- [ ] All boxes checked; `npm run build && npm start` reviewed in a real browser;
      plan marked complete
