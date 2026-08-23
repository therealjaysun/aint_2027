import PageShell from "@/components/page-shell";
import { takeaways } from "@/data/takeaways";

export const metadata = { title: "Summary" };

export default function SummaryPage() {
  return (
    <PageShell
      title="Summary"
      eyebrow="The scenario in one page"
      description="The full summary — narrative, key metrics, and takeaways — lands here in Phase 4. The takeaways already exist in the data layer:"
    >
      <ul className="space-y-3">
        {takeaways.map((t) => (
          <li key={t.id} className="font-serif text-body leading-7">
            <span className="tabnum font-sans text-small font-semibold text-muted">
              {t.n}
            </span>{" "}
            {t.title} — {t.body}
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
