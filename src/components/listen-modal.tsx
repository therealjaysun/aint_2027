"use client";

import { useEffect, useState } from "react";
import { Headphones, Play, X } from "lucide-react";
import { cn } from "@/lib/utils";

/** Deterministic pseudo-waveform (audio itself is a placeholder, F13). */
function Waveform() {
  const bars = Array.from({ length: 32 }, (_, i) => {
    const h = 20 + Math.round(Math.abs(Math.sin(i * 0.9)) * 60) + (i % 3) * 6;
    return Math.min(h, 100);
  });
  return (
    <div className="flex h-12 flex-1 items-center gap-[3px]" aria-hidden>
      {bars.map((h, i) => (
        <div key={i} className="w-1 rounded-sm bg-rule" style={{ height: `${h}%` }} />
      ))}
    </div>
  );
}

export default function ListenModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 font-sans text-small text-ink/80 hover:bg-rule/50 hover:text-ink"
      >
        <Headphones className="h-4 w-4" aria-hidden />
        <span className="hidden sm:inline">Listen</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-6"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Listen to this scenario"
            className="w-full max-w-md border border-rule bg-paper p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-serif text-h3 font-bold">Listen to the burst</p>
                <p className="mt-1 font-sans text-small text-muted">
                  Audio narration is coming soon. The written scenario is complete.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="rounded p-1 text-muted hover:bg-rule/50 hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>

            <div className="mt-5 flex items-center gap-4 border border-rule bg-rule/20 p-4">
              <button
                type="button"
                disabled
                title="Audio coming soon"
                className={cn(
                  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full",
                  "border border-rule bg-paper text-muted"
                )}
              >
                <Play className="h-5 w-5" aria-hidden />
              </button>
              <Waveform />
              <span className="tabnum font-sans text-xs text-muted">0:00 / —:—</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
