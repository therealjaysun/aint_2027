// Small, dependency-free helpers used across pages and components.

/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Format a plain number with thousands separators. */
export function formatNumber(n: number, digits = 0): string {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(n);
}

/** Format a currency amount, defaulting to US dollars and compact for large values. */
export function formatCurrency(n: number, opts?: { compact?: boolean }): string {
  const compact = opts?.compact ?? true;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: compact ? "compact" : "standard",
    maximumFractionDigits: compact ? 1 : 0,
  }).format(n);
}

/** Format an ISO date (YYYY-MM-DD) as e.g. "Aug 22, 2026". */
export function formatDate(iso: string, locale = "en-US"): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/** Clamp a number between min and max. */
export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

/** Turn a ratio (0..1) into a percentage string. */
export function pct(ratio: number, digits = 0): string {
  return `${formatNumber(ratio * 100, digits)}%`;
}
