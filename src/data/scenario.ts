// Foreword, FAQ, and side-panel structure for the flagship "/" page.

import type { PeriodKey } from "@/types";

export const foreword = {
  date: "April 2027",
  author: "D. Okafor · M. Lindqvist · R. Tanaka · A. Marsh",
  epigraph: {
    text: "The machines were better than we believed. The balance sheets were worse.",
    attribution: "Scenario foreword, April 2027",
  },
  paragraphs: [
    "ain't 2027 is a data-heavy fiction: a complete walk through the largest infrastructure build-out in computing history, told the way a risk desk would tell it — numbers first, story second. Everything on this page is invented: the companies, the models, the spreads. The shape of the story is not.",
    "We start in 2024, when spending on AI compute was already outrunning anything it had demonstrated it could buy, and we end in April 2027, at the point where the two most likely futures separate: an orderly correction, and a crash. This page is the main scenario; everything after the branch is labeled a branch, not a forecast.",
    "Read it as one sitting — about forty minutes — or jump to the chapters you care about. The side panel keeps your place, and every number is pinned to a footnote.",
  ],
};

export const faq = [
  {
    question: "What is this?",
    answer:
      "A complete, fictional scenario of the AI build-out from 2024 to a branch point in April 2027: six chapters of history, eight charts, and two labeled endings. It is written to answer one question — what does a correction, or a crash, actually look like on the data?",
  },
  {
    question: "How did you write it?",
    answer:
      "We started from a handful of observable features of the real build-out — capex curves, power constraints, compute concentration, credit structures — and then invented a consistent world around them. No company, model, or number in this document is real; the footnotes say so.",
  },
  {
    question: "Why is it valuable?",
    answer:
      "Because a concrete, internally consistent failure is easier to use than an abstract warning. If you work on this industry, the branch indicators in chapter 6 are a checklist: the moment the scissors open, you will recognize it.",
  },
  {
    question: "Who are you?",
    answer:
      "Four analysts at the Ledger Institute — D. Okafor, M. Lindqvist, R. Tanaka, A. Marsh — who write scenarios the way insurance actuaries write them: to be read after the fact, and occasionally before.",
  },
];

export interface PanelSection {
  id: string;
  title: string;
  period?: PeriodKey;
  accent?: string;
}

// Side-panel sections for "/". `period` selects which stat cards to show when
// that section is active; `accent` colors the active marker for endings.
export const panelSections: PanelSection[] = [
  { id: "foreword", title: "Foreword" },
  { id: "faq", title: "Questions" },
  { id: "baseline", title: "Baseline, 2024", period: "2024" },
  { id: "c1", title: "01 · The Golden Age", period: "mid-2025" },
  { id: "c2", title: "02 · No End in Sight", period: "late-2025" },
  { id: "c3", title: "03 · The Revenue Question", period: "early-2026" },
  { id: "c4", title: "04 · Momentum & Bubble", period: "mid-2026" },
  { id: "c5", title: "05 · Peak Euphoria", period: "late-2026" },
  { id: "c6", title: "06 · The Stumble", period: "apr-2027" },
  { id: "branch", title: "The branch, Apr 2027", period: "apr-2027", accent: "#D97706" },
  { id: "ending-a", title: "A · The Soft Landing", period: "apr-2027", accent: "#2563EB" },
  { id: "ending-b", title: "B · The Crash", period: "apr-2027", accent: "#DC2626" },
  { id: "takeaways", title: "Takeaways" },
  { id: "footnotes", title: "Footnotes" },
];

export const branchLabel = "April 2027";
