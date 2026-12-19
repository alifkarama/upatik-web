import Link from "next/link";

import { cn } from "@/lib/utils";

/**
 * Pilihan filter berbentuk tautan (?kategori=...). Opsi pertama "Semua" berarti tanpa filter.
 * Opsi dengan jumlah 0 disembunyikan (kecuali sedang aktif) agar tidak mengarah ke daftar kosong.
 */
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
  const semua = [
    { value: "", label: "Semua" },
    ...options.filter((o) => o.jumlah !== 0 || o.value === aktif),
  ];
  return (
    <nav
      aria-label={label}
      className="-mx-1 flex min-w-0 gap-2 overflow-x-auto px-1 py-0.5 sm:flex-wrap sm:overflow-visible"
    >
      {semua.map((o) => {
        const isAktif = (aktif ?? "") === o.value;
        return (
          <Link
            key={o.value || "semua"}
            href={buatHref(o.value || undefined)}
            aria-current={isAktif ? "true" : undefined}
            className={cn(
              "inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:h-9",
              isAktif
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-background hover:border-primary/40 hover:text-primary",
            )}
          >
            {o.label}
            {o.jumlah !== undefined && (
              <span
                className={cn(
                  "grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-xs tabular-nums",
                  isAktif ? "bg-primary-foreground/20" : "bg-muted text-muted-foreground",
                )}
              >
                {o.jumlah}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
