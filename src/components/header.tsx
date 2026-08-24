"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import LanguageSelector from "./language-selector";
import ListenModal from "./listen-modal";

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const nav = (onNavigate?: () => void) => (
    <nav aria-label="Primary" className="flex flex-col gap-0.5 md:flex-row md:items-center md:gap-1">
      {site.nav.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={onNavigate}
          className={cn(
            "rounded px-3 py-1.5 font-sans text-small",
            isActive(item.href)
              ? "font-semibold text-ink"
              : "text-ink/70 hover:bg-rule/50 hover:text-ink"
          )}
          aria-current={isActive(item.href) ? "page" : undefined}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );

  return (
    <header className="no-print sticky top-0 z-10 border-b border-rule bg-paper">
      <div className="mx-auto flex max-w-chart items-center justify-between gap-4 px-6 py-3.5">
        <Link href="/" className="flex items-baseline gap-3">
          <span className="font-serif text-h3 font-bold">{site.name}</span>
          <span className="hidden font-sans text-small text-muted md:inline">{site.tagline}</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {nav()}
          <span className="mx-2 h-4 w-px bg-rule" aria-hidden />
          <ListenModal />
          <LanguageSelector />
        </div>

        <div className="flex items-center gap-1 md:hidden">
          <ListenModal />
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label="Toggle menu"
            className="rounded p-2 text-ink/80 hover:bg-rule/50"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-rule px-6 py-4 md:hidden">
          {nav(() => setMobileOpen(false))}
          <div className="mt-3 flex items-center gap-2 border-t border-rule pt-3">
            <LanguageSelector />
            <span className="font-sans text-xs text-muted">Translations coming soon</span>
          </div>
        </div>
      )}
    </header>
  );
}
