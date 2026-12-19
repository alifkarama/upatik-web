import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { StatusKelolaBadge } from "@/components/common/status-kelola-badge";
import { LABEL_KATEGORI_SISTEM } from "@/lib/config/label";
import type { Sistem } from "@/types/sistem";

import { SistemLogo } from "./sistem-logo";

/** Satu baris di katalog sistem: logo, nama, kategori, ringkasan, dan status kelola. */
export function SistemCard({ sistem }: { sistem: Sistem }) {
  return (
    <article className="group relative grid grid-cols-[auto_1fr_auto] items-start gap-x-4 gap-y-2 row-hover px-4 py-5 sm:px-6 md:grid-cols-[auto_minmax(0,1fr)_15rem_auto] md:items-center">
      <SistemLogo sistem={sistem} />
      <div className="min-w-0">
        <h3 className="flex flex-wrap items-baseline gap-x-2 font-heading text-lg font-bold">
          <Link
            href={`/sistem/${sistem.slug}`}
            className="rounded-sm outline-none group-hover:text-primary after:absolute after:inset-0 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {sistem.nama}
          </Link>
          <span className="text-sm font-normal text-muted-foreground">
            {LABEL_KATEGORI_SISTEM[sistem.kategori]}
          </span>
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{sistem.deskripsi}</p>
      </div>
      <ChevronRight
        className="mt-1 size-5 text-muted-foreground transition-transform duration-200 ease-(--ease-out) group-hover:translate-x-0.5 group-hover:text-primary md:order-last md:mt-0"
        aria-hidden
      />
      <div className="col-start-2 md:col-start-auto">
        <StatusKelolaBadge status={sistem.status_kelola} />
      </div>
    </article>
  );
}
