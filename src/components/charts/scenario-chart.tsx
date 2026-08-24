"use client";

import dynamic from "next/dynamic";
import type { ScenarioChartSpec } from "@/types";
import ComputeDots from "./compute-dots";
import TimeHorizon from "./time-horizon";
import ScenarioProb from "./scenario-prob";
import CapexScissors from "./capex-scissors";
import Bubble from "./bubble";
import CrashIndicators from "./crash-indicators";

// The two recharts-based charts are client-only (recharts needs the DOM for
// measurement); the six SVG charts are plain functions and ship statically.

const ChinaCompute = dynamic(() => import("./china-compute-client"), {
  ssr: false,
  loading: () => <div className="h-[280px]" />,
});
const ComputeAllocation = dynamic(() => import("./compute-allocation-client"), {
  ssr: false,
  loading: () => <div className="h-[280px]" />,
});

export default function ScenarioChart({ spec }: { spec: ScenarioChartSpec }) {
  switch (spec.chart) {
    case "computeDots":
      return <ComputeDots />;
    case "chinaCompute":
      return <ChinaCompute />;
    case "computeAllocation":
      return <ComputeAllocation />;
    case "timeHorizon":
      return <TimeHorizon />;
    case "scenarioProb":
      return <ScenarioProb />;
    case "capexScissors":
      return <CapexScissors variant={spec.variant} />;
    case "bubble":
      return <Bubble />;
    case "crashIndicators":
      return <CrashIndicators variant={spec.variant} />;
    default:
      return null;
  }
}
