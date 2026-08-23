// Print-related helpers. The actual print rules live in globals.css under
// `@media print`; these helpers expose the class names and a small API so
// components can opt individual sections in/out of printing.

export const NO_PRINT = "print:hidden";
export const PRINT_ONLY = "hidden print:block";
export const AVOID_BREAK = "break-inside-avoid";

/**
 * Returns a class string for an element that should only render on paper.
 * Pass `always` to force it into the print layout regardless of screen rules.
 */
export function printClass(always = false): string {
  if (always) return "break-inside-avoid";
  return PRINT_ONLY;
}

/**
 * Detects whether the current medium is print. Safe on the server (returns
 * false) so it can be called during prerendering without touching `window`.
 */
export function isPrint(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(print)").matches ?? false;
}
