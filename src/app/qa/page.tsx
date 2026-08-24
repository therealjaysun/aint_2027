import type { Metadata } from "next";
import { chapters } from "@/data/chapters";
import { endingComparison, endings } from "@/data/endings";
import { footnotes } from "@/data/footnotes";
import { metrics } from "@/data/metrics";
import { takeaways } from "@/data/takeaways";
import { compute } from "@/data/supplements";
import Accordion from "@/components/accordion";
import BranchPoint from "@/components/branch-point";
import Callout from "@/components/callout";
import Chapter from "@/components/chapter";
import Ending, { EndingComparisonTable } from "@/components/ending";
import FigureChart from "@/components/figure-chart";
import ForecastChart from "@/components/forecast-chart";
import { FootnoteGroup, FootnoteRef } from "@/components/footnote";
import Foreword from "@/components/foreword";
import ListenModal from "@/components/listen-modal";
import PdfButton from "@/components/pdf-button";
import SidePanel from "@/components/side-panel";
import StatCards from "@/components/stat-cards";
import Takeaways from "@/components/takeaways";
import WatchLink from "@/components/watch-link";

export const metadata: Metadata = {
  title: "QA — Component Checks",
  description: "Internal rendering checks for the ain't 2027 component set.",
};

const qaSections = [
  { id: "qa-cards", title: "Stat cards" },
  { id: "qa-calls", title: "Callouts & accordion" },
  { id: "qa-foreword", title: "Foreword & actions" },
  { id: "qa-chapter", title: "Chapter blocks" },
  { id: "qa-branch", title: "Branch & endings" },
  { id: "qa-takeaways", title: "Takeaways" },
  { id: "qa-footnotes", title: "Footnotes" },
  { id: "qa-tail", title: "Scroll-spy tail" },
];

const FILLER =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor " +
  "incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud " +
  "exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure " +
  "dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.";

export default function QaPage() {
  const chapter = chapters[0];
  const figure = chapter.blocks.find((b) => b.kind === "figure" && b.figure)?.figure;
  const dataset = compute.datasets[0];
  const [a, b] = endings;

  return (
    <div className="px-6 py-12">
      <div className="mx-auto flex max-w-chart gap-12">
        <main className="min-w-0 flex-1">
          <p className="font-sans text-small font-semibold uppercase tracking-wide text-muted">
            Internal
          </p>
          <h1 className="mt-2 font-serif text-h1 font-bold">Component checks</h1>
          <p className="mt-3 max-w-prose font-serif text-body text-ink/80">
            Every Phase 2 primitive rendered once against real data, for visual and behavior
            checks before the flagship pages are rebuilt on top of them.
          </p>

          <section id="qa-cards" className="mt-16 scroll-mt-24">
            <h2 className="font-serif text-h2 font-bold">Stat cards</h2>
            <div className="mt-4">
              <StatCards metrics={metrics} />
            </div>
          </section>

          <section id="qa-calls" className="mt-16 scroll-mt-24">
            <h2 className="font-serif text-h2 font-bold">Callouts &amp; accordion</h2>
            <div className="mt-4 space-y-2">
              <Callout tone="info" label="The setup">
                A short informational note renders inline, uncollapsed.
              </Callout>
              <Callout tone="warning" label="Watch this">
                Warnings use the amber edge and label.
              </Callout>
              <Callout tone="success" label="Two endings">
                Success uses the green edge.
              </Callout>
              <Callout tone="danger" label="Do not miss">
                Danger uses the red edge for the harshest notes.
              </Callout>
              <Callout
                tone="info"
                label="Long note"
                expandable
              >
                {FILLER} {FILLER}
              </Callout>
            </div>
            <div className="mt-6">
              <Accordion
                items={[
                  {
                    question: "Why do the charts load late?",
                    answer: "Recharts renders client-side; the shell and note paint first.",
                  },
                  {
                    question: "Is any of this real?",
                    answer: "No. Every company, model, and number in this scenario is invented.",
                  },
                  {
                    question: "How do I get the PDF?",
                    answer: "Use the Download PDF button; it triggers the browser print dialog.",
                  },
                ]}
              />
            </div>
          </section>

          <section id="qa-foreword" className="mt-16 scroll-mt-24">
            <h2 className="font-serif text-h2 font-bold">Foreword &amp; actions</h2>
            <div className="mt-4">
              <Foreword
                date="2026"
                author="The Ledger Institute"
                epigraph={{
                  text: "Every boom ends the same way: one quarter, the math stops working.",
                  attribution: "Field notes, autumn 2026",
                }}
                paragraphs={[
                  "This page exercises the foreword block the flagship scenario opens with, including its action row.",
                ]}
                actions={
                  <>
                    <PdfButton />
                    <WatchLink />
                    <ListenModal />
                  </>
                }
              />
            </div>
          </section>

          <section id="qa-chapter" className="mt-16 scroll-mt-24">
            <h2 className="font-serif text-h2 font-bold">Chapter blocks</h2>
            <div className="mt-4">
              <Chapter chapter={chapter} />
            </div>
            {figure ? (
              <FigureChart spec={figure} source="Standalone figure check" />
            ) : null}
            <ForecastChart dataset={dataset} />
          </section>

          <section id="qa-branch" className="mt-16 scroll-mt-24">
            <h2 className="font-serif text-h2 font-bold">Branch &amp; endings</h2>
            <div className="mt-4">
              <BranchPoint endings={endings} />
              <Ending ending={a} />
              <EndingComparisonTable rows={endingComparison} a={a.name} b={b.name} />
              <Ending ending={b} />
            </div>
          </section>

          <section id="qa-takeaways" className="mt-16 scroll-mt-24">
            <h2 className="font-serif text-h2 font-bold">Takeaways</h2>
            <div className="mt-4">
              <Takeaways takeaways={takeaways} />
            </div>
          </section>

          <section id="qa-footnotes" className="mt-16 scroll-mt-24">
            <h2 className="font-serif text-h2 font-bold">Footnotes</h2>
            <p className="mt-4 font-serif text-body leading-7 text-ink/90">
              This paragraph cites <FootnoteRef id="S1" /> and <FootnoteRef id="S2" /> to verify
              the superscript links into the footnotes page.
            </p>
            <div className="mt-6">
              <FootnoteGroup footnotes={footnotes} />
            </div>
          </section>

          <section id="qa-tail" className="mt-16 scroll-mt-24">
            <h2 className="font-serif text-h2 font-bold">Scroll-spy tail</h2>
            <div className="mt-4 space-y-5">
              {[1, 2, 3, 4].map((i) => (
                <p key={i} className="max-w-prose font-serif text-body leading-7 text-ink/80">
                  {FILLER}
                </p>
              ))}
            </div>
          </section>
        </main>

        <SidePanel sections={qaSections} metrics={metrics} />
      </div>
    </div>
  );
}
