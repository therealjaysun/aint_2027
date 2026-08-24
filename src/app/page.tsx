import type { Metadata } from "next";
import { foreword, faq, panelSections } from "@/data/scenario";
import { chapters } from "@/data/chapters";
import { endingComparison, endings } from "@/data/endings";
import { footnotes } from "@/data/footnotes";
import { periodMetrics } from "@/data/metrics";
import { takeaways } from "@/data/takeaways";
import Accordion from "@/components/accordion";
import BranchPoint from "@/components/branch-point";
import Chapter from "@/components/chapter";
import Ending, { EndingComparisonTable } from "@/components/ending";
import { FootnoteGroup } from "@/components/footnote";
import Foreword from "@/components/foreword";
import ListenModal from "@/components/listen-modal";
import PdfButton from "@/components/pdf-button";
import SidePanel from "@/components/side-panel";
import StatCards from "@/components/stat-cards";
import Takeaways from "@/components/takeaways";
import WatchLink from "@/components/watch-link";

export const metadata: Metadata = {
  title: "The scenario",
  description:
    "A complete, fictional walk through the AI compute build-out from 2024 to a branch point in April 2027: six chapters, eight charts, two labeled endings.",
};

export default function HomePage() {
  const [a, b] = endings;
  return (
    <div className="px-6 py-12">
      <div className="mx-auto flex max-w-chart gap-12">
        <main className="min-w-0 flex-1">
          <div id="foreword" className="scroll-mt-24">
            <Foreword
              date={foreword.date}
              author={foreword.author}
              epigraph={foreword.epigraph}
              paragraphs={foreword.paragraphs}
              actions={
                <>
                  <PdfButton />
                  <WatchLink />
                  <ListenModal />
                </>
              }
            />
          </div>

          <section id="faq" className="mt-16 scroll-mt-24">
            <h2 className="font-serif text-h2 font-bold">Questions</h2>
            <div className="mt-4">
              <Accordion items={faq} />
            </div>
          </section>

          <section id="baseline" className="mt-16 scroll-mt-24">
            <h2 className="font-serif text-h2 font-bold">The baseline, 2024</h2>
            <p className="mt-2 max-w-prose font-serif text-body leading-7 text-ink/80">
              The numbers at the start of the period, before the build-out got ahead of itself.
            </p>
            <div className="mt-4">
              <StatCards metrics={periodMetrics["2024"]} />
            </div>
          </section>

          <div className="mt-4">
            {chapters.map((c) => (
              <Chapter key={c.id} chapter={c} />
            ))}
          </div>

          <BranchPoint endings={endings} />

          <Ending ending={a} />
          <EndingComparisonTable rows={endingComparison} a={a.name} b={b.name} />
          <Ending ending={b} />

          <section id="takeaways" className="mt-16 scroll-mt-24">
            <h2 className="font-serif text-h2 font-bold">Takeaways</h2>
            <div className="mt-6">
              <Takeaways takeaways={takeaways} />
            </div>
          </section>

          <section id="footnotes" className="mt-16 scroll-mt-24">
            <h2 className="font-serif text-h2 font-bold">Footnotes &amp; sources</h2>
            <div className="mt-4">
              <FootnoteGroup footnotes={footnotes} />
            </div>
          </section>
        </main>

        <SidePanel sections={panelSections} periodMetrics={periodMetrics} />
      </div>
    </div>
  );
}
