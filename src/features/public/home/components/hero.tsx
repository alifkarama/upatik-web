import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink, Search } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { StatusKelolaBadge } from "@/components/common/status-kelola-badge";
import { buttonVariants } from "@/components/ui/button";
import { SistemLogo } from "@/features/public/sistem/components/sistem-logo";
import { deskripsiSingkat } from "@/lib/format";
import { PERMOHONAN_ONLINE_URL } from "@/lib/config/site";
import { cn } from "@/lib/utils";
import type { Sistem } from "@/types/sistem";

export interface Statistik {
  sistem: number;
  pegawai: number;
  dokumen: number;
  informasi: number;
}

/**
 * Pembuka beranda. Kiri: pesan dan aksi utama. Kanan: "papan direktori" berisi
 * sistem Akses Cepat (tampil_di_beranda) dan kotak cari ke katalog, sehingga
 * pengunjung bisa langsung membuka sistem dari layar pertama.
 */
export function Hero({ sistem, statistik }: { sistem: Sistem[]; statistik: Statistik }) {
  return (
    <section className="border-b bg-muted">
      <div className="container-page grid gap-10 py-12 md:py-16 lg:grid-cols-[1fr_minmax(0,34rem)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:py-20">
        <div>
          <h1 className="text-display lg:text-[4.25rem]">
            Teknologi informasi yang menggerakkan kampus
          </h1>
          <p className="mt-6 max-w-xl text-lead">
            Temukan sistem informasi kampus beserta pengelolanya, kenali layanan dan tim UPA TIK,
            serta unduh dokumen resmi TIK di satu tempat.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/sistem" className={cn(buttonVariants({ size: "xl" }), "sm:w-auto")}>
              Katalog sistem <ArrowRight data-icon="inline-end" aria-hidden />
            </Link>
            <Link
              href="/layanan"
              className={cn(buttonVariants({ size: "xl", variant: "outline" }), "sm:w-auto")}
            >
              Layanan kami
            </Link>
            <a
              href={PERMOHONAN_ONLINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ size: "xl", variant: "ghost" }), "sm:w-auto")}
            >
              Permohonan online <ExternalLink data-icon="inline-end" aria-hidden />
              <span className="sr-only">(membuka tab baru)</span>
            </a>
          </div>
        </div>

        <PapanDirektori sistem={sistem} total={statistik.sistem} />

        {/* Di HP muncul setelah papan direktori; di layar lebar menempel di bawah kolom kiri. */}
        <p className="max-w-xl border-t pt-6 text-sm text-muted-foreground lg:self-end">
          Saat ini tercatat <Angka>{statistik.sistem}</Angka> sistem,{" "}
          <Angka>{statistik.pegawai}</Angka> pegawai, <Angka>{statistik.dokumen}</Angka> dokumen
          resmi, dan <Angka>{statistik.informasi}</Angka> berita dan pengumuman.
        </p>
      </div>
    </section>
  );
}

function Angka({ children }: { children: React.ReactNode }) {
  return <strong className="font-semibold text-foreground tabular-nums">{children}</strong>;
}

function PapanDirektori({ sistem, total }: { sistem: Sistem[]; total: number }) {
  return (
    <section
      aria-labelledby="akses-cepat"
      className="self-start overflow-hidden rounded-xl border bg-card lg:col-start-2 lg:row-span-2 lg:row-start-1"
    >
      <div className="flex flex-col gap-0.5 px-5 pt-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h2 id="akses-cepat" className="font-heading text-lg font-bold">
          Akses cepat
        </h2>
        <p className="text-sm text-muted-foreground">Sistem yang paling sering dipakai</p>
      </div>

      <form role="search" action="/sistem" className="relative px-5 pt-4 pb-3">
        <label htmlFor="cari-sistem-beranda" className="sr-only">
          Cari sistem
        </label>
        <Search
          className="pointer-events-none absolute top-1/2 left-8 mt-0.5 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <input
          id="cari-sistem-beranda"
          name="q"
          type="search"
          placeholder="Cari sistem kampus, mis. SION"
          className="h-11 w-full rounded-lg border border-input bg-background pr-3 pl-9 text-base transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        />
      </form>

      {sistem.length === 0 ? (
        <EmptyState className="m-5 mt-2" title="Belum ada sistem di Akses Cepat" />
      ) : (
        <ul className="divide-y border-t">
          {sistem.map((s, i) => (
            <li key={s.id} className="enter-rise" style={{ "--i": i } as React.CSSProperties}>
              <BarisSistem sistem={s} />
            </li>
          ))}
        </ul>
      )}

      <div className="border-t px-5 py-1">
        <Link
          href="/sistem"
          className="group flex min-h-11 items-center justify-between gap-2 rounded-md text-sm font-semibold text-primary outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          Lihat semua {total} sistem
          <ArrowRight
            className="size-4 transition-transform duration-200 ease-(--ease-out) group-hover:translate-x-0.5"
            aria-hidden
          />
        </Link>
      </div>
    </section>
  );
}

function BarisSistem({ sistem: s }: { sistem: Sistem }) {
  const eksternal = Boolean(s.url_akses);
  return (
    <a
      href={s.url_akses || `/sistem/${s.slug}`}
      target={eksternal ? "_blank" : undefined}
      rel={eksternal ? "noopener noreferrer" : undefined}
      className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1.5 row-hover px-5 py-3.5 outline-none focus-visible:bg-muted"
    >
      <SistemLogo sistem={s} className="row-span-2" />
      <span className="min-w-0">
        <span className="block font-semibold group-hover:text-primary">{s.nama}</span>
        <span className="line-clamp-1 block text-sm text-muted-foreground">
          {deskripsiSingkat(s.deskripsi)}
        </span>
      </span>
      <ArrowUpRight
        className="row-span-2 size-4 text-muted-foreground transition-[color,transform] duration-200 ease-(--ease-out) group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
        aria-hidden
      />
      <StatusKelolaBadge status={s.status_kelola} className="col-start-2" />
      {eksternal && <span className="sr-only">(membuka tab baru)</span>}
    </a>
  );
}
