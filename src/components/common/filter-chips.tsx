import Link from "next/link";

import { cn } from "@/lib/utils";

/** Pilihan filter berbentuk tautan (?kategori=...). Opsi pertama "Semua" berarti tanpa filter. */
export function FilterChips({
  options,
  aktif,
  buatHref,
  label = "Filter",
}: {
  options: { value: string; label: string; jumlah?: number }[];
  aktif?: string;
  buatHref: (value?: string) => string;
  label?: string;
}) {
  const semua = [{ value: "", label: "Semua" }, ...options];
  return (
    <nav aria-label={label} className="-mx-1 flex flex-wrap gap-2 px-1">
      {semua.map((o) => {
        const isAktif = (aktif ?? "") === o.value;
        return (
          <Link
            key={o.value || "semua"}
            href={buatHref(o.value || undefined)}
            aria-current={isAktif ? "true" : undefined}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
              isAktif
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-background hover:bg-accent hover:text-accent-foreground",
            )}
          >
            {o.label}
            {o.jumlah !== undefined && (
              <span className={cn("text-xs", isAktif ? "opacity-80" : "text-muted-foreground")}>
                {o.jumlah}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
