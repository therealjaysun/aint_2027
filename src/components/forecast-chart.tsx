"use client";

import dynamic from "next/dynamic";
import type { ForecastDataset, TableSpec } from "@/types";
import ChartFrame from "./chart-frame";
import type { SurfaceSeries } from "./chart-surface";
import { cn } from "@/lib/utils";

const ChartSurface = dynamic(() => import("./chart-surface"), {
  ssr: false,
  loading: () => <div className="h-64" aria-hidden />,
});

function DataTable({ table }: { table: TableSpec }) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full border-collapse font-sans text-small">
        {table.caption ? (
          <caption className="pb-2 text-left font-serif text-body font-semibold">
            {table.caption}
          </caption>
        ) : null}
        <thead>
          <tr className="border-b border-rule">
            {table.headers.map((h) => (
              <th
                key={h}
                className="py-2 pr-4 text-left font-sans text-xs font-semibold uppercase tracking-wide text-muted"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i} className="border-b border-rule/60 last:border-0">
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={cn("py-2 pr-4", j === 0 ? "font-semibold" : "tabnum text-ink/80")}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const statusTone: Record<string, string> = {
  "on track": "text-blue",
  "at risk": "text-amber",
  missed: "text-red",
};

function CategoryList({ items }: { items: NonNullable<ForecastDataset["categories"]> }) {
  return (
    <ul className="mt-4 divide-y divide-rule border-y border-rule">
      {items.map((c) => (
        <li key={c.label} className="flex items-baseline justify-between gap-4 py-2">
          <span className="font-serif text-body">{c.label}</span>
          <span className="text-right">
            {c.status ? (
              <span
                className={cn(
                  "font-sans text-xs font-semibold uppercase tracking-wide",
                  statusTone[c.status] ?? "text-muted"
                )}
              >
                {c.status}
              </span>
            ) : null}
            {c.detail ? (
              <span className="mt-0.5 block font-sans text-xs leading-5 text-muted">{c.detail}</span>
            ) : null}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Renders a supplement forecast dataset (a ForecastDataset from src/data/supplements). */
export default function ForecastChart({
  dataset,
  sources,
}: {
  dataset: ForecastDataset;
  sources?: string[];
}) {
  const series: SurfaceSeries[] = dataset.series.map((s) => ({
    id: s.id,
    name: s.name,
    color: s.color,
    points: s.points,
  }));

  return (
    <ChartFrame
      title={dataset.title}
      note={dataset.note}
      source={sources?.join(" · ") ?? dataset.sources.join(" · ")}
      className="no-print"
    >
      <ChartSurface type={dataset.chartType} series={series} unit={dataset.unit} />
      {dataset.subtitle ? (
        <p className="mt-2 font-sans text-small text-muted">{dataset.subtitle}</p>
      ) : null}
      {dataset.categories && dataset.categories.length > 0 ? (
        <CategoryList items={dataset.categories} />
      ) : null}
      {dataset.table ? <DataTable table={dataset.table} /> : null}
    </ChartFrame>
  );
}
