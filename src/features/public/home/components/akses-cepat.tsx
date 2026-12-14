import { ArrowUpRight } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { SistemLogo } from "@/features/public/sistem/components/sistem-logo";
import { deskripsiSingkat } from "@/lib/format";
import type { Sistem } from "@/types/sistem";

import { SectionHeading } from "./section-heading";

/** Grid Akses Cepat: sistem dengan tampil_di_beranda = true. */
export function AksesCepat({ items }: { items: Sistem[] }) {
  return (
    <section aria-labelledby="akses-cepat" className="container-page section-y">
      <SectionHeading
        id="akses-cepat"
        eyebrow="Akses cepat"
        title="Sistem yang paling sering dipakai"
        description="Masuk langsung ke sistem kampus favorit sivitas Politeknik Negeri Bali."
        href="/sistem"
        hrefLabel="Semua sistem"
      />
      {items.length === 0 ? (
        <EmptyState className="mt-10" title="Belum ada sistem di Akses Cepat" />
      ) : (
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-[repeat(auto-fit,minmax(10rem,1fr))]">
          {items.map((s) => (
            <li key={s.id}>
              <a
                href={s.url_akses || `/sistem/${s.slug}`}
                target={s.url_akses ? "_blank" : undefined}
                rel={s.url_akses ? "noopener noreferrer" : undefined}
                className="group relative flex h-full card-hover flex-col items-center gap-3 rounded-2xl border bg-card p-5 text-center outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <SistemLogo
                  sistem={s}
                  className="size-14 rounded-2xl bg-gradient-to-br from-secondary to-accent text-primary transition-colors group-hover:from-primary group-hover:to-brand group-hover:text-primary-foreground"
                />
                <span>
                  <span className="block text-sm leading-snug font-semibold">{s.nama}</span>
                  <span className="mt-1 line-clamp-2 block text-xs leading-snug text-muted-foreground">
                    {deskripsiSingkat(s.deskripsi)}
                  </span>
                </span>
                <ArrowUpRight
                  className="absolute top-3 right-3 size-4 text-muted-foreground transition-colors group-hover:text-primary"
                  aria-hidden
                />
                {s.url_akses && <span className="sr-only">(membuka tab baru)</span>}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
