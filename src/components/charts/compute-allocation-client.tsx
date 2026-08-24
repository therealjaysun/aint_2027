"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { computeAllocation } from "@/data/scenario-charts";

// C3 — share of frontier compute by use (100% stacked bars, 2024 vs 2027).

export default function ComputeAllocation() {
  const data = computeAllocation.categories.map((year, i) => ({
    year,
    research: computeAllocation.series[0].values[i] / 100,
    training: computeAllocation.series[1].values[i] / 100,
    dataGen: computeAllocation.series[2].values[i] / 100,
    deployment: computeAllocation.series[3].values[i] / 100,
  }));

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 8, right: 16, left: 8, bottom: 0 }} barCategoryGap="25%">
        <CartesianGrid strokeDasharray="3 3" stroke="#E5E2DA" vertical={false} />
        <XAxis dataKey="year" tick={{ fontSize: 11, fill: "#6B6860" }} interval={0} />
        <YAxis
          domain={[0, 1]}
          tickFormatter={(v: number) => `${Math.round(v * 100)}%`}
          tick={{ fontSize: 11, fill: "#6B6860" }}
        />
        <Tooltip
          formatter={(value: number | string, name: string) => [
            `${Math.round(Number(value) * 100)}%`,
            name,
          ]}
        />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Bar dataKey="research" name="Research" stackId="a" fill="#2563EB" />
        <Bar dataKey="training" name="Frontier training" stackId="a" fill="#D97706" />
        <Bar dataKey="dataGen" name="Data generation" stackId="a" fill="#6B6860" />
        <Bar dataKey="deployment" name="Deployment" stackId="a" fill="#15803D" />
      </BarChart>
    </ResponsiveContainer>
  );
}
