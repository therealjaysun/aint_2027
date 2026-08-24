import PageShell from "@/components/page-shell";
import { site } from "@/data/site";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <PageShell
      title="About this site"
      eyebrow="The fine print"
      description={`${site.name} is a fictional scenario, not a prediction and not financial advice.`}
    >
      <div className="space-y-4 font-serif text-body leading-7 text-ink/80">
        <p>
          Every company, model, person, metric, and chart on this site is
          invented. The publishers, the data sources, and the “analysts”
          quoted in the footnotes do not exist. The scenario borrows the shape
          of real debates about AI investment, capabilities, and risk — but
          nothing here is drawn from a real forecast, and no real entity is
          criticized or endorsed.
        </p>
        <p>
          {site.name} is published by the fictional {site.publisher}. Questions
          and corrections can be sent to {site.footer.contact}.
        </p>
        <p>
          Built with Next.js, TypeScript, and hand-drawn charts. No cookies,
          no analytics, no tracking.
        </p>
      </div>
    </PageShell>
  );
}
