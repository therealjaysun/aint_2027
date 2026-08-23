import Link from "next/link";
import type { Metric, MetricTone } from "@/types";
import { cn } from "@/lib/utils";

function Sparkline({ values, stroke }: { values: number[]; stroke: string }) {
  const w = 96;
  const h = 28;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const points = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * w;
      const y = h - 3 - ((v - min) / range) * (h - 6);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-7 w-full" preserveAspectRatio="none" aria-hidden>
      <polyline points={points} fill="none" stroke={stroke} strokeWidth="1.5" />
    </svg>
  );
}

const toneColor: Record<MetricTone, { text: string; stroke: string }> = {
  up: { text: "text-blue", stroke: "#2563EB" },
  down: { text: "text-red", stroke: "#DC2626" },
  flat: { text: "text-muted", stroke: "#6B6860" },
};

/** The hero KPI cards (F8): value, delta, sparkline, source. */
export default function StatCards({ metrics }: { metrics: Metric[] }) {
  return (
    <section
      className="grid grid-cols-1 gap-px overflow-hidden border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4"
      aria-label="Key metrics"
    >
      {metrics.map((m) => {
        const tone = toneColor[m.tone];
        return (
          <article key={m.id} className="bg-paper p-4">
            <p className="font-sans text-xs font-semibold uppercase tracking-wide text-muted">
              {m.label}
            </p>
            <p className="mt-2 font-serif text-h2 font-bold">
              <span className="tabnum">{m.value}</span>
              {m.unit ? (
                <span className="ml-2 font-sans text-small font-normal text-muted">{m.unit}</span>
              ) : null}
            </p>
            <p className={cn("tabnum mt-1 font-sans text-small font-semibold", tone.text)}>
              {m.delta}
            </p>
            <div className="mt-3">
              <Sparkline values={m.spark} stroke={tone.stroke} />
            </div>
            <p className="mt-2 font-sans text-xs text-muted">
              As of {m.asOf} ·{" "}
              <Link href={`/footnotes#${m.source}`} className="hover:text-ink hover:underline">
                {m.source}
              </Link>
            </p>
          </article>
        );
      })}
    </section>
  );
}
