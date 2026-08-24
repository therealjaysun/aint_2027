import Link from "next/link";
import type { Block, Chapter } from "@/types";
import { periodMetrics } from "@/data/metrics";
import Callout from "./callout";
import ChartFrame from "./chart-frame";
import FigureChart from "./figure-chart";
import { FootnoteRef } from "./footnote";
import ScenarioChart from "./charts/scenario-chart";
import StatCards from "./stat-cards";

function Cites({ cite }: { cite?: string[] }) {
  if (!cite || cite.length === 0) return null;
  return (
    <span className="ml-1 inline-flex gap-0.5 align-super">
      {cite.map((c) => (
        <FootnoteRef key={c} id={c} />
      ))}
    </span>
  );
}

function TableBlock({ table }: { table: NonNullable<Block["table"]> }) {
  return (
    <div className="my-8 overflow-x-auto">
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
                <td key={j} className={j === 0 ? "py-2 pr-4 font-semibold" : "tabnum py-2 pr-4 text-ink/80"}>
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

function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case "prose":
      return (
        <p className="mt-5 font-serif text-body leading-7 text-ink/90">
          {block.text}
          <Cites cite={block.cite} />
        </p>
      );
    case "callout":
      return (
        <Callout tone={block.tone} label={block.label} expandable={(block.text?.length ?? 0) > 160}>
          {block.text}
        </Callout>
      );
    case "quote":
      return (
        <blockquote className="my-8 border-l-2 border-rule pl-5">
          <p className="font-serif text-h3 italic leading-8 text-ink/90">{block.text}</p>
          {block.label ? (
            <cite className="mt-2 block font-sans text-small not-italic text-muted">— {block.label}</cite>
          ) : null}
        </blockquote>
      );
    case "figure":
      return block.figure ? <FigureChart spec={block.figure} /> : null;
    case "table":
      return block.table ? <TableBlock table={block.table} /> : null;
    case "chart":
      return block.chart ? (
        <ChartFrame
          title={block.chart.title}
          note={block.chart.note}
          source={
            block.chart.sources && block.chart.sources.length > 0
              ? block.chart.sources.join(" · ")
              : undefined
          }
        >
          <ScenarioChart spec={block.chart} />
        </ChartFrame>
      ) : null;
    case "stats":
      return (
        <div className="my-8">
          {block.label ? (
            <h3 className="mb-3 font-serif text-h3 font-semibold text-ink/80">{block.label}</h3>
          ) : null}
          <StatCards metrics={periodMetrics[block.period ?? "late-2026"]} />
        </div>
      );
    default:
      return null;
  }
}

/** A scenario chapter: header + typed blocks + next-chapter link (F4/F5). */
export default function Chapter({ chapter }: { chapter: Chapter }) {
  return (
    <article id={chapter.id} className="scroll-mt-24">
      <header className="mt-16 border-b border-rule pb-4">
        {chapter.asOf ? (
          <p className="tabnum font-sans text-xs uppercase tracking-wide text-muted">{chapter.asOf}</p>
        ) : null}
        <h2 className="mt-2 font-serif text-h1 font-bold">
          <span className="tabnum text-muted">{String(chapter.number).padStart(2, "0")}</span> {chapter.title}
        </h2>
        {chapter.subtitle ? (
          <p className="mt-1 font-serif text-h3 italic text-ink/70">{chapter.subtitle}</p>
        ) : null}
      </header>
      <div>
        {chapter.blocks.map((b, i) => (
          <BlockView key={i} block={b} />
        ))}
      </div>
      {chapter.next ? (
        <p className="mt-10 border-t border-rule pt-4">
          <Link
            href={chapter.next.href}
            className="font-sans text-small font-semibold text-blue hover:underline"
          >
            Next: {chapter.next.label} →
          </Link>
        </p>
      ) : null}
    </article>
  );
}
