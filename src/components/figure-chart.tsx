"use client";

import dynamic from "next/dynamic";
import type { FigureSpec } from "@/types";
import ChartFrame from "./chart-frame";
import type { SurfaceChartType, SurfaceSeries } from "./chart-surface";

const ChartSurface = dynamic(() => import("./chart-surface"), {
  ssr: false,
  loading: () => <div className="h-64" aria-hidden />,
});

interface FigureData {
  points?: { x: string | number; y: number }[];
  series?: { id?: string; name?: string; points?: { x: string | number; y: number }[] }[];
  unit?: string;
}

const kindMap: Record<FigureSpec["kind"], SurfaceChartType> = {
  line: "line",
  bars: "bars",
  groupedBars: "groupedBars",
  sparkline: "line",
  circular: "donut",
  donut: "donut",
  area: "area",
};

/** Renders a chapter figure (a FigureSpec from src/data/chapters.ts). */
export default function FigureChart({ spec, source }: { spec: FigureSpec; source?: string }) {
  const data = spec.data as FigureData;
  const type = kindMap[spec.kind];

  let series: SurfaceSeries[];
  if (data.series && data.series.length > 0) {
    series = data.series.map((s, i) => ({
      id: s.id ?? `s${i + 1}`,
      name: s.name ?? `Series ${i + 1}`,
      points: s.points ?? [],
    }));
  } else {
    series = [{ id: "value", name: spec.title, points: data.points ?? [] }];
  }

  return (
    <ChartFrame title={spec.title} note={spec.note} source={source}>
      <ChartSurface type={type} series={series} unit={data.unit} />
    </ChartFrame>
  );
}
