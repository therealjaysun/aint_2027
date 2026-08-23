"use client";

import { Printer } from "lucide-react";

/** "Download PDF" is a browser print action (F14). Hidden in print itself. */
export default function PdfButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-1.5 border border-rule bg-paper px-3 py-1.5 font-sans text-small font-semibold text-ink transition-colors hover:bg-rule/40"
    >
      <Printer className="h-3.5 w-3.5" aria-hidden />
      Download PDF
    </button>
  );
}
