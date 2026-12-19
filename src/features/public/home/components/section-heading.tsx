import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

/** Judul bagian beranda: judul, deskripsi, dan tautan "lihat semua". */
export function SectionHeading({
  id,
  title,
  description,
  href,
  hrefLabel,
  className,
}: {
  id: string;
  title: string;
  description?: string;
  href?: string;
  hrefLabel?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-x-8 gap-y-4", className)}>
      <div className="max-w-2xl">
        <h2 id={id} className="text-h2">
          {title}
        </h2>
        {description && <p className="mt-3 text-muted-foreground">{description}</p>}
      </div>
      {href && hrefLabel && <LihatSemua href={href}>{hrefLabel}</LihatSemua>}
    </div>
  );
}

/** Tautan teks "lihat semua" dengan panah yang bergeser sedikit saat disorot. */
export function LihatSemua({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-semibold text-primary outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      {children}
      <ArrowRight
        className="size-4 transition-transform duration-200 ease-(--ease-out) group-hover:translate-x-0.5"
        aria-hidden
      />
    </Link>
  );
}
