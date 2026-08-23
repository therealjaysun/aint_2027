"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, ChevronDown } from "lucide-react";
import { LANGUAGES, localeMeta } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Compact language switcher; unavailable locales show "coming soon". */
export default function LanguageSelector() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const segment = pathname.split("/")[1] ?? "";
  const current = LANGUAGES.find((l) => l.code === segment) ?? LANGUAGES[0];
  const meta = localeMeta(current.code);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="inline-flex items-center gap-1 rounded px-2 py-1.5 font-sans text-xs uppercase tracking-wide text-ink/80 hover:bg-rule/50 hover:text-ink"
      >
        {meta.code}
        <ChevronDown
          className={cn("h-3.5 w-3.5 text-muted transition-transform", open && "rotate-180")}
          aria-hidden
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Choose language"
          className="absolute right-0 top-full z-50 mt-1 w-40 border border-rule bg-paper py-1 shadow-md"
        >
          {LANGUAGES.map((lang) => {
            const l = localeMeta(lang.code);
            const active = l.code === current.code;
            return (
              <li key={l.code} role="option" aria-selected={active}>
                {l.available ? (
                  <a
                    href={l.code === "en" ? "/" : `/${l.code}`}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center justify-between px-3 py-1.5 font-sans text-small hover:bg-rule/40",
                      active ? "font-semibold text-ink" : "text-ink/75"
                    )}
                  >
                    {l.name}
                    {active ? <Check className="h-3.5 w-3.5" aria-hidden /> : null}
                  </a>
                ) : (
                  <span className="flex items-center justify-between px-3 py-1.5 font-sans text-small text-muted/70">
                    {l.name}
                    <span className="text-xs">coming soon</span>
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
