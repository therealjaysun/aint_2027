import PageShell from "@/components/page-shell";
import ResearchStub from "@/components/research-stub";
import { takeoff } from "@/data/supplements";

export const metadata = { title: "The Takeoff Forecast" };

export default function TakeoffForecastPage() {
  return (
    <PageShell
      title={takeoff.title}
      eyebrow="Research · 03"
      description={takeoff.intro}
    >
      <ResearchStub supplement={takeoff} />
    </PageShell>
  );
}
