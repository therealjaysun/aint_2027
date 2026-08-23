import PageShell from "@/components/page-shell";
import ResearchStub from "@/components/research-stub";
import { compute } from "@/data/supplements";

export const metadata = { title: "The Compute Forecast" };

export default function ComputeForecastPage() {
  return (
    <PageShell
      title={compute.title}
      eyebrow="Research · 01"
      description={compute.intro}
    >
      <ResearchStub supplement={compute} />
    </PageShell>
  );
}
