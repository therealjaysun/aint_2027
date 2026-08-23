import type { Supplement } from "@/types";

/**
 * Phase 1 stub for /research/<slug> pages: renders the supplement's
 * intro and a placeholder list of its figures. Full charts land in
 * Phases 2–3.
 */
export default function ResearchStub({ supplement }: { supplement: Supplement }) {
  return (
    <div className="mt-8">
      <p className="font-sans text-small text-muted">{supplement.asOf}</p>
      <p className="mt-3 font-serif text-body leading-7 text-ink/80">
        {supplement.intro}
      </p>

      <h2 className="mt-8 font-serif text-h2 font-bold">Figures</h2>
      <p className="mt-1 font-sans text-small text-muted">
        Charts are in production. The data below is wired and will render here.
      </p>
      <ul className="mt-4 divide-y divide-rule border-y border-rule">
        {supplement.datasets.map((d) => (
          <li
            key={d.title}
            className="flex items-baseline justify-between gap-4 py-3"
          >
            <span className="font-serif text-body">{d.title}</span>
            <span className="shrink-0 font-sans text-xs uppercase tracking-wide text-muted">
              {d.chartType}
            </span>
          </li>
        ))}
      </ul>

      <h2 className="mt-8 font-serif text-h2 font-bold">Sources</h2>
      <ul className="mt-2 space-y-1">
        {supplement.sources.map((s) => (
          <li key={s} className="font-sans text-small text-muted">
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}
