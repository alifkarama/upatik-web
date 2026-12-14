import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { SistemLogo } from "@/features/public/sistem/components/sistem-logo";
import type { Sistem } from "@/types/sistem";

/** Grid Akses Cepat: sistem dengan tampil_di_beranda = true. */
export function AksesCepat({ items }: { items: Sistem[] }) {
  return (
    <section aria-labelledby="akses-cepat" className="container-page pt-14">
      <div className="rounded-lg border bg-card p-6 md:p-8">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-eyebrow text-muted-foreground">01 / Sistem</p>
            <h2 id="akses-cepat" className="mt-1 text-h3">
              Akses Cepat
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Sistem yang paling sering dipakai sivitas.
            </p>
          </div>
          <Link href="/sistem" className="text-sm font-medium text-primary hover:underline">
            Semua sistem
          </Link>
        </div>
        {items.length === 0 ? (
          <EmptyState className="mt-6" title="Belum ada sistem di Akses Cepat" />
        ) : (
          <ul className="mt-6 grid grid-cols-2 overflow-hidden rounded-md border-t border-l sm:grid-cols-3 lg:grid-cols-6">
            {items.map((s) => (
              <li key={s.id} className="border-r border-b">
                <a
                  href={s.url_akses || `/sistem/${s.slug}`}
                  target={s.url_akses ? "_blank" : undefined}
                  rel={s.url_akses ? "noopener noreferrer" : undefined}
                  className="group flex h-full flex-col items-center gap-2 bg-card p-4 text-center transition-colors outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
                >
                  <SistemLogo sistem={s} />
                  <span className="text-sm leading-snug font-medium">{s.nama}</span>
                  <ArrowUpRight
                    className="size-3.5 text-muted-foreground group-hover:text-primary"
                    aria-hidden
                  />
                  {s.url_akses && <span className="sr-only">(membuka tab baru)</span>}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
