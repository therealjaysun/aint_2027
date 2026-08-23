import { cn } from "@/lib/utils";

interface PageShellProps {
  title: string;
  eyebrow?: string;
  description?: string;
  children?: React.ReactNode;
  className?: string;
}

/**
 * Shared stub shell for Phase 1 routes: consistent title block over the
 * reading column, with room for placeholder body content.
 */
export default function PageShell({
  title,
  eyebrow,
  description,
  children,
  className,
}: PageShellProps) {
  return (
    <div className={cn("px-6 py-12", className)}>
      <div className="reading">
        {eyebrow && (
          <p className="font-sans text-small font-semibold uppercase tracking-wide text-muted">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-2 font-serif text-h1 font-bold">{title}</h1>
        {description && (
          <p className="mt-3 max-w-prose font-serif text-body text-ink/80">
            {description}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </div>
  );
}
