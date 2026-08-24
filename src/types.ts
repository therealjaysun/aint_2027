// Shared domain types for ain't 2027.
// Kept in one module so the data layer (src/data), components, and pages
// all import a single source of truth.

// ---------- Site ----------
export interface NavItem {
  label: string;
  href: string;
}

export interface Language {
  code: string; // e.g. "en"
  name: string; // e.g. "English"
  available: boolean;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  publisher: string;
  contact: string;
  year: string;
  nav: NavItem[];
  languages: Language[];
  footer: {
    about: string;
    footnotes: string;
    disclaimer: string;
    contact: string;
  };
}

// ---------- Metrics (hero KPI cards) ----------
export type MetricTone = "up" | "down" | "flat";

export interface Metric {
  id: string;
  label: string;
  value: string;
  unit?: string;
  delta: string;
  tone: MetricTone;
  spark: number[]; // last ~12 periods, normalized or raw
  asOf: string; // ISO date
  source: string; // e.g. "S1"
}

// ---------- Burst timeline ----------
export type MarkerKind = "milestone" | "warning" | "event";

export interface TimelineEvent {
  date: string; // ISO date
  label: string;
  detail?: string;
  marker: MarkerKind;
}

export interface TimelineChapter {
  id: number;
  title: string;
  subtitle?: string;
  dateRange?: string; // e.g. "Jul → Sep 2026"
  lead?: string;
  events: TimelineEvent[];
}

// ---------- Main scenario chapters ----------
export type BlockKind =
  | "prose"
  | "callout"
  | "figure"
  | "quote"
  | "table"
  | "chart"
  | "stats";

/** Coarse periods the scenario's stat cards switch between. */
export type PeriodKey =
  | "2024"
  | "mid-2025"
  | "late-2025"
  | "early-2026"
  | "mid-2026"
  | "late-2026"
  | "apr-2027";

/** Identifiers for the flagship scenario charts (C1–C8 in the master plan). */
export type ScenarioChartId =
  | "computeDots"
  | "chinaCompute"
  | "computeAllocation"
  | "timeHorizon"
  | "scenarioProb"
  | "capexScissors"
  | "bubble"
  | "crashIndicators";

export interface ScenarioChartSpec {
  id: string;
  chart: ScenarioChartId;
  title: string;
  note?: string;
  variant?: "intro" | "full";
  sources?: string[];
}

export interface FigureSpec {
  id: string;
  title: string;
  kind: "line" | "bars" | "groupedBars" | "sparkline" | "circular" | "donut" | "area";
  note?: string;
  data: Record<string, unknown>;
}

export interface TableSpec {
  id: string;
  caption?: string;
  headers: string[];
  rows: (string | number)[][];
}

export interface Block {
  kind: BlockKind;
  text?: string;
  label?: string;
  tone?: "info" | "warning" | "success" | "danger";
  figure?: FigureSpec;
  table?: TableSpec;
  /** Present when `kind: "chart"` — a flagship scenario chart (C1–C8). */
  chart?: ScenarioChartSpec;
  /** Present when `kind: "stats"` — which period's stat cards to render. */
  period?: PeriodKey;
  cite?: string[];
}

export interface Chapter {
  id: string; // "c1".."c6"
  number: number; // 0..6 (chapter 0 is "the setup")
  title: string;
  subtitle?: string;
  asOf?: string;
  blocks: Block[];
  next?: { label: string; href: string };
}

// ---------- Endings ----------
export interface EndingBranch {
  label: string;
  detail?: string;
  href?: string;
}

export interface Ending {
  id: "A" | "B";
  name: string;
  tagline: string;
  summary: string;
  color: string;
  /** Sectioned body rendered between the summary and the branch bullets. */
  sections?: { heading: string; text: string }[];
  /** Closing note, rendered as a callout in the ending's tone. */
  callout?: {
    tone: "info" | "warning" | "success" | "danger";
    label: string;
    text: string;
  };
  branches: { label: string; detail?: string }[];
}

export interface EndingComparison {
  dimension: string;
  a: string;
  b: string;
}

// ---------- Footnotes ----------
export interface Footnote {
  id: string;
  text: string;
}

export interface SourceRef {
  id: string; // "S1".."Sn"
  name: string;
  url?: string;
  accessed?: string;
}

export interface Methodology {
  id: string;
  title: string;
  paragraphs: string[];
}

// ---------- Summary takeaways ----------
export type Confidence = "high" | "medium" | "low";

export interface Takeaway {
  id: string;
  n: number;
  title: string;
  confidence: Confidence;
  body: string;
  cite?: string[];
}

// ---------- Supplements (shared forecast shape) ----------
export interface ForecastPoint {
  x: string | number;
  y: number;
  name?: string;
}

export interface ForecastSeries {
  id: string;
  name: string;
  color?: string;
  points: ForecastPoint[];
}

export interface ForecastDataset {
  title: string;
  subtitle?: string;
  asOf: string;
  unit?: string;
  chartType: "line" | "bars" | "groupedBars" | "stackedBars" | "donut" | "area";
  series: ForecastSeries[];
  table?: TableSpec;
  categories?: { label: string; status?: string; detail?: string }[];
  note?: string;
  sources: string[];
}

export interface Supplement {
  slug: string;
  title: string;
  intro: string;
  asOf: string;
  sources: string[];
  datasets: ForecastDataset[];
}
