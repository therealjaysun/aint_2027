import PageShell from "@/components/page-shell";
import {
  correctionsLog,
  footnotes,
  methodology,
  sources,
} from "@/data/footnotes";

export const metadata = { title: "Footnotes & Sources" };

export default function FootnotesPage() {
  return (
    <PageShell
      title="Footnotes & Sources"
      eyebrow="Provenance"
      description="Every number on this site traces back to a source in this list. Because the scenario is fictional, the sources are fictional too — but they follow real academic conventions, and the corrections log shows how the site would amend its own record."
    >
      <h2 className="font-serif text-h2 font-bold">Footnotes</h2>
      <ol className="mt-3 space-y-3">
        {footnotes.map((f) => (
          <li key={f.id} className="border-l-2 border-rule pl-4">
            <span className="tabnum font-sans text-small font-semibold text-muted">
              {f.id}
            </span>{" "}
            <span className="font-serif text-body">{f.text}</span>
          </li>
        ))}
      </ol>

      <h2 className="mt-10 font-serif text-h2 font-bold">Data sources</h2>
      <ol className="mt-3 space-y-3">
        {sources.map((s) => (
          <li key={s.id} className="border-l-2 border-rule pl-4">
            <p className="font-serif text-body">
              <span className="tabnum font-sans text-small font-semibold text-muted">
                {s.id}
              </span>{" "}
              {s.name}
            </p>
            {s.accessed ? (
              <p className="mt-0.5 font-sans text-small text-muted">
                Accessed {s.accessed}
              </p>
            ) : null}
          </li>
        ))}
      </ol>

      <h2 className="mt-10 font-serif text-h2 font-bold">Method notes</h2>
      {methodology.map((m) => (
        <section key={m.id} className="mt-3 border-l-2 border-rule pl-4">
          <p className="font-serif text-body">
            <span className="tabnum font-sans text-small font-semibold text-muted">
              {m.id}
            </span>{" "}
            {m.title}
          </p>
          {m.paragraphs.map((p, i) => (
            <p key={i} className="mt-1 font-sans text-small text-muted">
              {p}
            </p>
          ))}
        </section>
      ))}

      <h2 className="mt-10 font-serif text-h2 font-bold">Corrections log</h2>
      {correctionsLog.length === 0 ? (
        <p className="mt-3 font-sans text-small text-muted">
          No corrections yet.
        </p>
      ) : (
        <ul className="mt-3 space-y-2">
          {correctionsLog.map((c) => (
            <li key={c.date} className="font-sans text-small text-ink/80">
              <span className="tabnum mr-2 text-muted">{c.date}</span>
              {c.note}
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  );
}
