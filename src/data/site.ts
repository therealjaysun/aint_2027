import type { SiteConfig } from "@/types";
import { LANGUAGES } from "@/lib/i18n";

export const site: SiteConfig = {
  name: "ain't 2027",
  tagline: "The AI bubble burst scenario",
  publisher: "The Ledger Institute",
  contact: "hello@ledger.example",
  year: "2026",
  nav: [
    { label: "Timeline", href: "/" },
    { label: "Summary", href: "/summary" },
    { label: "Research", href: "/research" },
    { label: "About", href: "/about" },
    { label: "Footnotes", href: "/footnotes" },
  ],
  languages: LANGUAGES,
  footer: {
    about: "About this project",
    footnotes: "Footnotes & sources",
    disclaimer: "Fictional scenario disclaimer",
    contact: "hello@ledger.example",
  },
};
