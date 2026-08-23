import Link from "next/link";
import { LANGUAGES, localeMeta } from "@/lib/i18n";
import PageShell from "./page-shell";

/** Phase 1 stub for /es /fr /it: translation is not available yet. */
export default function LanguageStub({ locale }: { locale: string }) {
  const meta = localeMeta(locale);
  return (
    <PageShell
      title={meta.name}
      eyebrow="Language"
      description={`${meta.name} is on the way but not available yet. The site is currently in English only.`}
    >
      <Link
        href="/"
        className="font-sans text-small font-semibold text-blue hover:underline"
      >
        Read the English version →
      </Link>
      <p className="mt-4 font-sans text-small text-muted">
        Planned languages:{" "}
        {LANGUAGES.filter((l) => l.available).map((l) => l.code).join(", ")}
        (available), {LANGUAGES.filter((l) => !l.available).map((l) => l.code).join(", ")} (coming
        soon).
      </p>
    </PageShell>
  );
}
