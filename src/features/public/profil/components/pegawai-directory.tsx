"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { AvatarPegawai } from "@/components/common/avatar-pegawai";
import { EmptyState } from "@/components/common/empty-state";
import { buttonVariants } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { Pegawai } from "@/types/pegawai";
import type { Sistem } from "@/types/sistem";

import { PegawaiDetail } from "./pegawai-detail";

/** Urutan tampil: mengikuti tingkat struktur, lalu atasan, lalu urutan. */
const urut = (a: Pegawai, b: Pegawai) =>
  a.level - b.level || (a.parent_id ?? 0) - (b.parent_id ?? 0) || a.urutan - b.urutan;

/** Direktori pegawai berupa kartu; detail tampil di modal tanpa pindah halaman. */
export function PegawaiDirectory({ items, sistem }: { items: Pegawai[]; sistem: Sistem[] }) {
  const [dipilih, setDipilih] = useState<Pegawai | null>(null);
  if (items.length === 0) return <EmptyState title="Belum ada data pegawai" />;

  const atasan = dipilih ? (items.find((p) => p.id === dipilih.parent_id) ?? null) : null;
  const sistemPic = dipilih ? sistem.filter((s) => s.pic_id === dipilih.id) : [];

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {[...items].sort(urut).map((p) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => setDipilih(p)}
              className="group flex h-full w-full card-hover flex-col items-center rounded-2xl border bg-card p-6 text-center outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span className="relative mb-5 block size-28">
                <span
                  aria-hidden
                  className="absolute inset-0 -rotate-6 rounded-3xl bg-secondary transition-transform duration-300 group-hover:rotate-6"
                />
                <AvatarPegawai
                  nama={p.nama}
                  foto={p.foto}
                  className="relative size-28 border-4 border-card text-2xl shadow-md"
                />
              </span>
              <span className="leading-snug font-semibold group-hover:text-primary">{p.nama}</span>
              <span className="mt-1 text-sm text-muted-foreground">{p.jabatan}</span>
              <span className="mt-auto w-full pt-5">
                <span className="block w-full rounded-lg border border-primary/20 py-2 text-sm font-semibold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  Lihat detail
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={dipilih !== null} onOpenChange={(open) => !open && setDipilih(null)}>
        <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto p-6 sm:max-w-2xl">
          {dipilih && (
            <>
              <DialogTitle className="sr-only">{dipilih.nama}</DialogTitle>
              <PegawaiDetail
                pegawai={dipilih}
                atasan={atasan}
                sistemPic={sistemPic}
                onPilihPegawai={setDipilih}
              />
              <div className="flex justify-end border-t pt-4">
                <Link
                  href={`/profil/pegawai/${dipilih.slug}`}
                  className={buttonVariants({ variant: "outline" })}
                >
                  Buka halaman profil <ArrowUpRight data-icon="inline-end" aria-hidden />
                </Link>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
