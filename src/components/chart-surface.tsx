"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export type SurfaceChartType =
  | "line"
  | "bars"
  | "groupedBars"
  | "stackedBars"
  | "donut"
  | "area";

export interface SurfaceSeries {
  id: string;
  name: string;
  color?: string;
  points: { x: string | number; y: number }[];
}

interface ChartSurfaceProps {
  type: SurfaceChartType;
  series: SurfaceSeries[];
  unit?: string;
}

const palette = [
  "#2563EB",
  "#D97706",
  "#DC2626",
  "#6B6860",
  "#0F766E",
  "#4B5563",
];

function colorFor(index: number, override?: string): string {
  return override ?? palette[index % palette.length];
}

function formatTick(v: number, unit?: string): string {
  const abs = Math.abs(v);
  let s: string;
  if (abs >= 1000) s = `${(v / 1000).toFixed(abs >= 10000 ? 0 : 1)}k`;
  else s = String(v);
  return unit ? `${s} ${unit}` : s;
}

function buildRows(series: SurfaceSeries[]): Record<string, string | number>[] {
  const rows = new Map<string, Record<string, string | number>>();
  for (const s of series) {
    for (const p of s.points) {
      const x = String(p.x);
      const row = rows.get(x) ?? { x };
      row[s.id] = p.y;
      rows.set(x, row);
    }
  }
  return [...rows.values()];
}

const axisTick = { fontSize: 12, fill: "#6B6860" };
const tooltipStyle = {
  background: "#FAF8F4",
  border: "1px solid #E5E1D8",
  borderRadius: 4,
  fontSize: 12,
  fontFamily: "system-ui, sans-serif",
};

/** The single Recharts renderer shared by chapter figures and supplement forecasts. */
export default function ChartSurface({ type, series, unit }: ChartSurfaceProps) {
  if (type === "donut") {
    const s = series[0];
    const data = (s?.points ?? []).map((p) => ({
      name: String(p.x),
      value: p.y,
    }));
    return (
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={44}
              outerRadius={84}
              paddingAngle={1}
              isAnimationActive={false}
            >
              {data.map((_, i) => (
                <Cell key={i} fill={data.length === 1 ? colorFor(0, s?.color) : palette[i % palette.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={tooltipStyle} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    );
  }

  const rows = buildRows(series);
  const multi = series.length > 1;

  const axes = (
    <>
      <CartesianGrid stroke="#E5E1D8" strokeDasharray="3 3" vertical={false} />
      <XAxis
        dataKey="x"
        tickLine={false}
        axisLine={{ stroke: "#E5E1D8" }}
        tick={axisTick}
      />
      <YAxis
        tickLine={false}
        axisLine={false}
        width={48}
        tick={axisTick}
        tickFormatter={(v: number) => formatTick(v, unit)}
      />
      <Tooltip
        contentStyle={tooltipStyle}
        formatter={(v: unknown) =>
          typeof v === "number" ? `${v}${unit ? ` ${unit}` : ""}` : String(v)
        }
      />
      {multi ? <Legend wrapperStyle={{ fontSize: 12 }} /> : null}
    </>
  );

  if (type === "line") {
    return (
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={rows}>
            {axes}
            {series.map((s, i) => (
              <Line
                key={s.id}
                type="monotone"
                dataKey={s.id}
                name={s.name}
                stroke={colorFor(i, s.color)}
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    );
  }

  if (type === "area") {
    return (
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={rows}>
            {axes}
            {series.map((s, i) => (
              <Area
                key={s.id}
                type="monotone"
                dataKey={s.id}
                name={s.name}
                stroke={colorFor(i, s.color)}
                fill={colorFor(i, s.color)}
                fillOpacity={0.15}
                isAnimationActive={false}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    );
  }

  const stacked = type === "stackedBars";
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={rows} barGap={2} barCategoryGap="28%">
          {axes}
          {series.map((s, i) => (
            <Bar
              key={s.id}
              dataKey={s.id}
              name={s.name}
              stackId={stacked ? "a" : undefined}
              fill={colorFor(i, s.color)}
              isAnimationActive={false}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
