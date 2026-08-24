import Link from "next/link";
import type { Ending } from "@/types";

/** The two-branch decision point (F10): A soft landing vs B the crash. */
export default function BranchPoint({ endings }: { endings: Ending[] }) {
  return (
    <section id="branch" className="mt-16 scroll-mt-24">
      <p className="font-sans text-small font-semibold uppercase tracking-wide text-muted">
        The branch
      </p>
      <h2 className="mt-1 font-serif text-h1 font-bold">Where the story splits</h2>
      <p className="mt-3 max-w-prose font-serif text-body leading-7 text-ink/85">
        The same burst, read two ways. Each branch traces what the correction leaves behind — the
        debt, the capacity, and the companies that survive it.
      </p>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {endings.map((e) => (
          <Link
            key={e.id}
            href={`#ending-${e.id.toLowerCase()}`}
            className="group border border-rule bg-paper p-6 transition-shadow hover:shadow-md"
            style={{ borderTopWidth: 3, borderTopColor: e.color }}
          >
            <p
              className="font-sans text-xs font-semibold uppercase tracking-wide"
              style={{ color: e.color }}
            >
              Branch {e.id}
            </p>
            <h3 className="mt-2 font-serif text-h2 font-bold">{e.name}</h3>
            <p className="mt-2 font-serif text-body italic leading-7 text-ink/75">{e.tagline}</p>
            <p
              className="mt-4 font-sans text-small font-semibold group-hover:underline"
              style={{ color: e.color }}
            >
              Read this branch →
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
