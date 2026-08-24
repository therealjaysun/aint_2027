"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { chinaCompute } from "@/data/scenario-charts";

// C2 — frontier training compute by origin (recharts client component).

export default function ChinaCompute() {
  const data = chinaCompute.rows.map((r) => ({
    year: r.q,
    cdz: r.cdz,
    deepPine: r.deepPine,
    china: r.china,
  }));

  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data} margin={{ top: 8, right: 16, left: 8, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E2DA" vertical={false} />
        <XAxis dataKey="year" tick={{ fontSize: 11, fill: "#6B6860" }} interval={1} />
        <YAxis
          tick={{ fontSize: 11, fill: "#6B6860" }}
          tickFormatter={(v: number) => v.toString()}
          label={{ value: "GW", angle: -90, position: "insideLeft", fontSize: 11, fill: "#6B6860" }}
        />
        <Tooltip
          formatter={(value: number | string, name: string) => [
            `${value} GW`,
            name,
          ]}
        />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <ReferenceLine
          x="2027-01"
          stroke="#1A1A18"
          strokeDasharray="4 4"
          label={{ value: "Branch", fontSize: 11, fill: "#1A1A18", position: "top" }}
        />
        <Area type="monotone" dataKey="cdz" name="CDZ (US)" stackId="1" stroke="#DC2626" fill="#DC2626" fillOpacity={0.35} />
        <Area
          type="monotone"
          dataKey="deepPine"
          name="DeepPine (US)"
          stackId="1"
          stroke="#D97706"
          fill="#D97706"
          fillOpacity={0.35}
        />
        <Area type="monotone" dataKey="china" name="China (state + private)" stackId="1" stroke="#6B6860" fill="#6B6860" fillOpacity={0.35} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
