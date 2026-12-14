import { IKON_LAYANAN, IKON_LAYANAN_UMUM } from "@/lib/config/ikon-layanan";
import type { Layanan } from "@/types/layanan";

import { SectionHeading } from "./section-heading";

/** Ringkasan layanan UPA TIK di beranda (informatif, tanpa form). */
export function LayananSorotan({ items }: { items: Layanan[] }) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="layanan-sorotan" className="bg-muted">
      <div className="container-page section-y">
        <SectionHeading
          id="layanan-sorotan"
          eyebrow="Layanan"
          title="Apa yang kami kerjakan"
          description="UPA TIK mendukung kegiatan akademik dan administrasi kampus lewat layanan berikut."
          href="/layanan"
          hrefLabel="Semua layanan"
        />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((l) => {
            const Icon = IKON_LAYANAN[l.slug] ?? IKON_LAYANAN_UMUM;
            return (
              <li key={l.id}>
                <article className="flex h-full flex-col rounded-2xl border bg-card p-6">
                  <span
                    aria-hidden
                    className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-primary to-brand text-primary-foreground"
                  >
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-5 text-h4">{l.nama}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{l.deskripsi}</p>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
