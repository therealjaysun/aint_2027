import type { Metric } from "@/types";

// Placeholder, illustrative figures. Values are fictional and shaped to tell
// the scenario; the sources (S1–S4) are defined in src/data/footnotes.ts.
export const metrics: Metric[] = [
  {
    id: "capex",
    label: "AI capital expenditure",
    value: "$1.4T",
    unit: "annual run-rate",
    delta: "+14% QoQ",
    tone: "up",
    spark: [320, 360, 410, 470, 540, 620, 705, 810, 940, 1080, 1210, 1400],
    asOf: "2026-06-30",
    source: "S1",
  },
  {
    id: "job-postings",
    label: "AI job postings",
    value: "2.1M",
    unit: "live listings",
    delta: "-8% QoQ",
    tone: "down",
    spark: [1250, 1380, 1510, 1620, 1760, 1890, 1980, 2050, 2110, 2140, 2180, 2100],
    asOf: "2026-06-30",
    source: "S2",
  },
  {
    id: "index",
    label: "AI sector index",
    value: "412.5",
    unit: "base 100 = Jan 2023",
    delta: "-31% YTD",
    tone: "down",
    spark: [100, 128, 165, 210, 268, 335, 402, 512, 640, 588, 505, 412],
    asOf: "2026-06-30",
    source: "S3",
  },
  {
    id: "valuation",
    label: "AI valuation",
    value: "12.8×",
    unit: "forward EV/EBITDA",
    delta: "3.2× 2019 median",
    tone: "up",
    spark: [4.1, 4.8, 5.6, 6.9, 8.2, 9.8, 11.1, 12.4, 13.9, 13.2, 12.1, 12.8],
    asOf: "2026-06-30",
    source: "S4",
  },
];
