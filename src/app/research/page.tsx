import Link from "next/link";
import PageShell from "@/components/page-shell";
import {
  compute,
  timelines,
  takeoff,
  goals,
  security,
} from "@/data/supplements";

export const metadata = { title: "Research" };

const supplements = [compute, timelines, takeoff, goals, security];

export default function ResearchIndexPage() {
  return (
    <PageShell
      title="Research"
      eyebrow="Five forecasts"
      description="Each forecast is a self-contained supplement: its own data, figures, and sources. All of it is fictional."
    >
      <ul className="divide-y divide-rule border-y border-rule">
        {supplements.map((s, i) => (
          <li key={s.slug} className="py-4">
            <Link
              href={`/research/${s.slug}`}
              className="group flex items-baseline justify-between gap-4"
            >
              <span className="font-serif text-body group-hover:text-blue group-hover:underline">
                <span className="tabnum mr-3 font-sans text-small text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s.title}
              </span>
              <span className="shrink-0 font-sans text-small text-muted">
                {s.datasets.length} figures →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
