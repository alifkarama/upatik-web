import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

/** Judul bagian beranda: label kecil, judul, deskripsi, dan tautan "lihat semua". */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  href,
  hrefLabel,
  className,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  href?: string;
  hrefLabel?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-4", className)}>
      <div className="max-w-2xl">
        <p className="text-eyebrow text-primary">{eyebrow}</p>
        <h2 id={id} className="mt-2 text-h2">
          {title}
        </h2>
        {description && <p className="mt-3 text-muted-foreground">{description}</p>}
      </div>
      {href && hrefLabel && (
        <Link
          href={href}
          className="group inline-flex items-center gap-1.5 rounded-full border bg-card px-4 py-2 text-sm font-semibold text-primary transition-colors outline-none hover:border-primary/40 hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {hrefLabel}
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden
          />
        </Link>
      )}
    </div>
  );
}
