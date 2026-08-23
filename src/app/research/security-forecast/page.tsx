import PageShell from "@/components/page-shell";
import ResearchStub from "@/components/research-stub";
import { security } from "@/data/supplements";

export const metadata = { title: "The AI Security Forecast" };

export default function SecurityForecastPage() {
  return (
    <PageShell
      title={security.title}
      eyebrow="Research · 05"
      description={security.intro}
    >
      <ResearchStub supplement={security} />
    </PageShell>
  );
}
