"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface CalloutProps {
  tone?: "info" | "warning" | "success" | "danger";
  label?: string;
  children: React.ReactNode;
  /** When true, long callouts start collapsed behind an Expand toggle. */
  expandable?: boolean;
}

const tones: Record<NonNullable<CalloutProps["tone"]>, { border: string; text: string }> = {
  info: { border: "border-l-blue", text: "text-blue" },
  warning: { border: "border-l-amber", text: "text-amber" },
  success: { border: "border-l-green", text: "text-green" },
  danger: { border: "border-l-red", text: "text-red" },
};

/** A bordered, tone-coded note (F6). */
export default function Callout({
  tone = "info",
  label,
  children,
  expandable,
}: CalloutProps) {
  const [open, setOpen] = useState(!expandable);
  const t = tones[tone];

  if (!expandable) {
    return (
      <aside className={cn("my-6 border-l-2 bg-rule/20 py-3 pl-4 pr-3", t.border)}>
        {label ? (
          <p className={cn("font-sans text-small font-semibold uppercase tracking-wide", t.text)}>
            {label}
          </p>
        ) : null}
        <div className={cn(label && "mt-1", "font-serif text-body leading-7 text-ink/85")}>
          {children}
        </div>
      </aside>
    );
  }

  return (
    <aside className={cn("my-6 border-l-2 bg-rule/20 py-3 pl-4 pr-3", t.border)}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-3 text-left"
      >
        <span className={cn("font-sans text-small font-semibold uppercase tracking-wide", t.text)}>
          {label ?? "Note"}
        </span>
        <ChevronDown
          className={cn("h-4 w-4 shrink-0 text-muted transition-transform", open && "rotate-180")}
          aria-hidden
        />
      </button>
      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-300",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <div className="mt-2 font-serif text-body leading-7 text-ink/85">{children}</div>
        </div>
      </div>
    </aside>
  );
}
