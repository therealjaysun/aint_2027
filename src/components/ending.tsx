import Link from "next/link";
import type { Ending as EndingType, EndingComparison } from "@/types";
import Callout from "./callout";

/** One of the two branch endings (F11). */
export default function Ending({ ending }: { ending: EndingType }) {
  return (
    <section
      id={`ending-${ending.id.toLowerCase()}`}
      className="mt-12 scroll-mt-24 border border-rule"
      style={{ borderLeftWidth: 4, borderLeftColor: ending.color }}
    >
      <header className="p-6">
        <p
          className="font-sans text-xs font-semibold uppercase tracking-wide"
          style={{ color: ending.color }}
        >
          Branch {ending.id}
        </p>
        <h3 className="mt-1 font-serif text-h2 font-bold">{ending.name}</h3>
        <p className="mt-1 font-serif text-body italic text-ink/75">{ending.tagline}</p>
        <p className="mt-4 font-serif text-body leading-7 text-ink/85">{ending.summary}</p>
      </header>
      {ending.sections && ending.sections.length > 0 && (
        <div className="border-t border-rule p-6">
          <div className="space-y-5">
            {ending.sections.map((s) => (
              <div key={s.heading}>
                <h4 className="font-serif text-body font-semibold text-ink/90">{s.heading}</h4>
                <p className="mt-1 font-serif text-body leading-7 text-ink/85">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      {ending.callout && (
        <div className="border-t border-rule p-6">
          <Callout tone={ending.callout.tone} label={ending.callout.label}>
            {ending.callout.text}
          </Callout>
        </div>
      )}
      {ending.branches.length > 0 && (
        <ul className="space-y-3 border-t border-rule p-6">
          {ending.branches.map((b) => (
            <li key={b.label} className="flex flex-wrap items-baseline gap-x-3">
              <span className="font-serif text-body font-semibold">{b.label}</span>
              {b.detail ? (
                <span className="w-full font-sans text-small leading-6 text-ink/70 sm:w-auto sm:flex-1">
                  {b.detail}
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      )}
      <p className="border-t border-rule p-6">
        <Link
          href="#branch"
          className="font-sans text-small font-semibold text-blue hover:underline"
        >
          ← Back to the branch, April 2027
        </Link>
      </p>
    </section>
  );
}

/** A-vs-B dimension comparison table (F12). */
export function EndingComparisonTable({
  rows,
  a,
  b,
}: {
  rows: EndingComparison[];
  a: string;
  b: string;
}) {
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full border-collapse font-sans text-small">
        <thead>
          <tr className="border-b-2 border-rule">
            <th className="py-2 pr-4 text-left align-bottom font-sans text-xs font-semibold uppercase tracking-wide text-muted">
              Dimension
            </th>
            <th className="py-2 pr-4 text-left align-bottom font-serif text-body font-bold text-blue">
              {a}
            </th>
            <th className="py-2 text-left align-bottom font-serif text-body font-bold text-red">
              {b}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.dimension} className="border-b border-rule last:border-0">
              <th className="py-2 pr-4 text-left align-top font-sans text-small font-semibold text-ink/80">
                {r.dimension}
              </th>
              <td className="py-2 pr-4 align-top text-ink/75">{r.a}</td>
              <td className="py-2 align-top text-ink/75">{r.b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
