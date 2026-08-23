import Link from "next/link";
import type { Confidence, Takeaway } from "@/types";
import { cn } from "@/lib/utils";

const confidenceTone: Record<Confidence, string> = {
  high: "text-blue",
  medium: "text-amber",
  low: "text-red",
};

/** Numbered takeaway list with confidence chips and source cites (F10). */
export default function Takeaways({ takeaways }: { takeaways: Takeaway[] }) {
  return (
    <ol className="space-y-8">
      {takeaways.map((t) => (
        <li key={t.id} className="border-l-2 border-rule pl-5">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="tabnum font-serif text-h2 font-bold">{String(t.n).padStart(2, "0")}</span>
            <h3 className="font-serif text-h3 font-semibold">{t.title}</h3>
            <span
              className={cn(
                "font-sans text-xs font-semibold uppercase tracking-wide",
                confidenceTone[t.confidence]
              )}
            >
              {t.confidence} confidence
            </span>
          </div>
          <p className="mt-2 max-w-prose font-serif text-body leading-7 text-ink/85">{t.body}</p>
          {t.cite && t.cite.length > 0 && (
            <p className="mt-1 font-sans text-small text-muted">
              Sources:{" "}
              {t.cite.map((c, i) => (
                <span key={c}>
                  {i > 0 ? ", " : null}
                  <Link href={`/footnotes#${c}`} className="text-blue hover:underline">
                    {c}
                  </Link>
                </span>
              ))}
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}
