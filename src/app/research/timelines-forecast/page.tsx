import PageShell from "@/components/page-shell";
import ResearchStub from "@/components/research-stub";
import { timelines } from "@/data/supplements";

export const metadata = { title: "The AI Timelines Forecast" };

export default function TimelinesForecastPage() {
  return (
    <PageShell
      title={timelines.title}
      eyebrow="Research · 02"
      description={timelines.intro}
    >
      <ResearchStub supplement={timelines} />
    </PageShell>
  );
}
