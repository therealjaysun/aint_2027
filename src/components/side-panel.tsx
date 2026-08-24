"use client";

import type { Metric, MetricTone } from "@/types";
import { useActiveSection } from "@/lib/useActiveSection";
import { cn } from "@/lib/utils";

function MiniSparkline({ values, stroke }: { values: number[]; stroke: string }) {
  const w = 120;
  const h = 32;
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
    <svg viewBox={`0 0 ${w} ${h}`} className="h-8 w-full" preserveAspectRatio="none" aria-hidden>
      <polyline points={points} fill="none" stroke={stroke} strokeWidth="1.5" />
    </svg>
  );
}

const toneStroke: Record<MetricTone, string> = {
  up: "#2563EB",
  down: "#DC2626",
  flat: "#6B6860",
};

interface SectionRef {
  id: string;
  title: string;
}

/**
 * Right-hand rail (C6): scroll-spy section list + key-number mini panel.
 * Renders only on large screens; the layout wrapper decides placement.
 */
export default function SidePanel({
  sections,
  metrics,
}: {
  sections: SectionRef[];
  metrics: Metric[];
}) {
  const active = useActiveSection(sections.map((s) => s.id));
  const lead = metrics[0];

  return (
    <aside className="no-print hidden w-72 shrink-0 lg:block" aria-label="Panel">
      <div className="sticky top-20">
        <p className="font-sans text-xs font-semibold uppercase tracking-wide text-muted">
          In this scenario
        </p>
        <nav className="mt-3">
          <ul className="space-y-1 border-l border-rule">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={cn(
                    "-ml-px block border-l-2 py-1 pl-3 font-sans text-small leading-5",
                    active === s.id
                      ? "border-blue font-semibold text-ink"
                      : "border-transparent text-ink/60 hover:text-ink"
                  )}
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-6 border-t border-rule pt-4">
          <p className="font-sans text-xs font-semibold uppercase tracking-wide text-muted">
            Key numbers
          </p>
          <ul className="mt-2 space-y-2">
            {metrics.map((m) => (
              <li key={m.id} className="flex items-baseline justify-between gap-3">
                <span className="font-sans text-small text-muted">{m.label}</span>
                <span className="tabnum font-sans text-small font-semibold text-ink">
                  {m.value}
                  {m.unit ? <span className="font-normal text-muted"> {m.unit}</span> : null}
                </span>
              </li>
            ))}
          </ul>
          {lead ? (
            <div className="mt-3 border-t border-rule pt-3">
              <p className="font-sans text-xs text-muted">{lead.label}</p>
              <MiniSparkline values={lead.spark} stroke={toneStroke[lead.tone]} />
            </div>
          ) : null}
        </div>
      </div>
    </aside>
  );
}
