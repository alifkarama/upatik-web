import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
          {items.map((l, i) => (
            <li key={l.id}>
              <article className="group relative flex h-full card-hover flex-col rounded-2xl border bg-card p-6 focus-within:ring-3 focus-within:ring-ring/50">
                <span
                  aria-hidden
                  className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-primary to-brand text-lg font-extrabold text-primary-foreground tabular-nums"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-h4">
                  <Link
                    href={`/layanan#${l.slug}`}
                    className="outline-none after:absolute after:inset-0"
                  >
                    {l.nama}
                  </Link>
                </h3>
                <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted-foreground">
                  {l.deskripsi}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  Selengkapnya
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
