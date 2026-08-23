import { cn } from "@/lib/utils";

interface ChartFrameProps {
  title: string;
  note?: string;
  source?: string;
  children: React.ReactNode;
  className?: string;
}

/** Shared chrome for every chart: title on top, note + source below. */
export default function ChartFrame({
  title,
  note,
  source,
  children,
  className,
}: ChartFrameProps) {
  return (
    <figure className={cn("chart-wrap my-10", className)}>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="font-serif text-h3 font-bold">{title}</p>
        {source ? (
          <p className="tabnum font-sans text-xs uppercase tracking-wide text-muted">
            {source}
          </p>
        ) : null}
      </figcaption>
      <div className="border-y border-rule py-4">{children}</div>
      {note ? (
        <p className="mt-2 font-sans text-small leading-5 text-muted">{note}</p>
      ) : null}
    </figure>
  );
}
