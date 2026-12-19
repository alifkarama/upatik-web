import Link from "next/link";

import { cn } from "@/lib/utils";

export function Logo({ className, inverse = false }: { className?: string; inverse?: boolean }) {
  return (
    <Link
      href="/"
      className={cn(
        "flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-md font-heading text-sm font-bold tracking-tight",
          inverse ? "bg-highlight text-highlight-foreground" : "bg-primary text-primary-foreground",
        )}
      >
        TIK
      </span>
      <span className="leading-tight">
        <span className="block font-heading text-base font-bold tracking-tight">UPA TIK</span>
        <span
          className={cn(
            "block text-xs",
            inverse ? "text-ink-foreground/70" : "text-muted-foreground",
          )}
        >
          Politeknik Negeri Bali
        </span>
      </span>
    </Link>
  );
}
