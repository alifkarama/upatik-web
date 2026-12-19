import { IKON_LAYANAN, IKON_LAYANAN_UMUM } from "@/lib/config/ikon-layanan";
import type { Layanan } from "@/types/layanan";

import { LihatSemua } from "./section-heading";

/** Ringkasan layanan UPA TIK di beranda (informatif, tanpa form). */
export function LayananSorotan({ items }: { items: Layanan[] }) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="layanan-sorotan" className="container-page section-y">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 id="layanan-sorotan" className="text-h2">
            Apa yang kami kerjakan
          </h2>
          <p className="mt-3 text-muted-foreground">
            UPA TIK mendukung kegiatan akademik dan administrasi kampus lewat layanan berikut.
          </p>
          <div className="mt-4">
            <LihatSemua href="/layanan">Semua layanan</LihatSemua>
          </div>
        </div>
        <ul className="divide-y border-y">
          {items.map((l) => {
            const Icon = IKON_LAYANAN[l.slug] ?? IKON_LAYANAN_UMUM;
            return (
              <li key={l.id} className="grid grid-cols-[auto_1fr] gap-x-5 py-6">
                <Icon className="mt-0.5 size-6 text-primary" aria-hidden />
                <div>
                  <h3 className="text-h4">{l.nama}</h3>
                  <p className="mt-1.5 max-w-2xl text-muted-foreground">{l.deskripsi}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
