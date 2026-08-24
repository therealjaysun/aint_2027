import Link from "next/link";
import type { Footnote as FootnoteType } from "@/types";

/** Superscript reference linking into /footnotes (F13). */
export function FootnoteRef({ id, label }: { id: string; label?: string }) {
  return (
    <sup>
      <Link
        href={`/footnotes#${id}`}
        className="footnote-ref text-blue hover:underline"
        aria-label={`Footnote ${id}`}
      >
        [{label ?? id.replace(/^fn-/, "")}]
      </Link>
    </sup>
  );
}

/** Numbered footnote list; each entry is addressable via its id anchor. */
export function FootnoteGroup({ footnotes }: { footnotes: FootnoteType[] }) {
  return (
    <ol className="space-y-3">
      {footnotes.map((f) => (
        <li key={f.id} id={f.id} className="border-l-2 border-rule pl-4">
          <span className="tabnum font-sans text-small font-semibold text-muted">{f.id}</span>{" "}
          <span className="font-serif text-body leading-6">{f.text}</span>
        </li>
      ))}
    </ol>
  );
}
