import PageShell from "@/components/page-shell";
import ResearchStub from "@/components/research-stub";
import { goals } from "@/data/supplements";

export const metadata = { title: "The AI Goals Forecast" };

export default function AiGoalsForecastPage() {
  return (
    <PageShell
      title={goals.title}
      eyebrow="Research · 04"
      description={goals.intro}
    >
      <ResearchStub supplement={goals} />
    </PageShell>
  );
}
