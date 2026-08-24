interface ForewordProps {
  date?: string;
  epigraph?: { text: string; attribution?: string };
  paragraphs?: string[];
  author?: string;
  /** Action row rendered as-is (PDF / listen / watch stubs). */
  actions?: React.ReactNode;
}

/** The opening block of the flagship scenario (F3). */
export default function Foreword({ date, epigraph, paragraphs, author, actions }: ForewordProps) {
  return (
    <section className="reading">
      {(date || author) && (
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          {date ? (
            <p className="font-sans text-small font-semibold uppercase tracking-wide text-muted">
              {date}
            </p>
          ) : null}
          {author ? (
            <p className="font-sans text-small text-muted">{author}</p>
          ) : null}
        </div>
      )}
      {epigraph && (
        <blockquote className="my-6 border-l-2 border-rule pl-4 font-serif text-body italic leading-7 text-ink/80">
          {epigraph.text}
          {epigraph.attribution ? (
            <cite className="mt-1 block font-sans text-small not-italic text-muted">
              {epigraph.attribution}
            </cite>
          ) : null}
        </blockquote>
      )}
      {paragraphs?.map((p, i) => (
        <p key={i} className="mt-5 font-serif text-body leading-7 text-ink/85">
          {p}
        </p>
      ))}
      {actions && <div className="no-print mt-8 flex flex-wrap items-center gap-3">{actions}</div>}
    </section>
  );
}
