import Link from "next/link";
import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="no-print border-t border-rule">
      <div className="mx-auto grid max-w-chart gap-8 px-6 py-10 sm:grid-cols-3">
        <div>
          <p className="font-serif text-h3 font-bold">{site.name}</p>
          <p className="mt-1 font-sans text-small text-muted">
            {site.tagline}
          </p>
          <p className="mt-4 font-sans text-small text-muted">
            Published by {site.publisher}.
          </p>
        </div>

        <div>
          <p className="font-sans text-small font-semibold uppercase tracking-wide text-muted">
            Explore
          </p>
          <ul className="mt-2 space-y-1">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-sans text-small text-ink/80 hover:text-ink hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-sans text-small font-semibold uppercase tracking-wide text-muted">
            About
          </p>
          <ul className="mt-2 space-y-1">
            <li>
              <Link
                href="/about"
                className="font-sans text-small text-ink/80 hover:text-ink hover:underline"
              >
                {site.footer.about}
              </Link>
            </li>
            <li>
              <Link
                href="/footnotes"
                className="font-sans text-small text-ink/80 hover:text-ink hover:underline"
              >
                {site.footer.footnotes}
              </Link>
            </li>
            <li>
              <a
                href={`mailto:${site.footer.contact}`}
                className="font-sans text-small text-ink/80 hover:text-ink hover:underline"
              >
                {site.footer.contact}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-rule">
        <div className="mx-auto flex max-w-chart flex-col gap-2 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-xs text-muted">
            © {site.year} {site.publisher}. {site.footer.disclaimer}: this is a
            fictional scenario. All companies, models, people, and figures are
            invented.
          </p>
          <p className="font-sans text-xs text-muted">
            {site.name} · built with Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
