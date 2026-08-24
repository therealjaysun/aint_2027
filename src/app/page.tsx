import Link from "next/link";
import PageShell from "@/components/page-shell";
import { site } from "@/data/site";
import { timelineChapters } from "@/data/timeline";

export const metadata = { title: "Timeline" };

export default function HomePage() {
  return (
    <div className="px-6 py-16">
      <div className="reading">
        <p className="font-sans text-small font-semibold uppercase tracking-wide text-muted">
          {site.tagline}
        </p>
        <h1 className="mt-3 font-serif text-h1 font-bold">
          What if the AI build-out outruns its demand?
        </h1>
        <p className="mt-4 font-serif text-body leading-7 text-ink/80">
          {site.name} is a fictional, data-heavy scenario: five forecasts, one
          timeline, and a walk through what a correction — or a crash — would
          actually look like. Everything on this site is invented, built from
          scratch, and clearly labeled as such.
        </p>

        <div className="mt-10">
          <h2 className="font-serif text-h2 font-bold">The timeline</h2>
          <p className="mt-1 font-sans text-small text-muted">
            Six chapters, from the first signs of froth to the reckoning.
          </p>
          <ol className="mt-4 space-y-3">
            {timelineChapters.map((ch) => (
              <li
                key={ch.id}
                className="flex items-baseline gap-4 border-l-2 border-rule pl-4"
              >
                <span className="tabnum font-sans text-small font-semibold text-muted">
                  {ch.id}
                </span>
                <span className="font-serif text-body">
                  {ch.title}
                  {ch.dateRange ? (
                    <span className="text-muted"> — {ch.dateRange}</span>
                  ) : null}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-10 font-serif text-body text-ink/80">
          The full story, the forecasts, and the sources live behind{" "}
          <Link href="/summary" className="text-blue hover:underline">
            Summary
          </Link>{" "}
          and{" "}
          <Link href="/research" className="text-blue hover:underline">
            Research
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
