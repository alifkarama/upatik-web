"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ChevronRight } from "lucide-react";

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
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[...items].sort(urut).map((p) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => setDipilih(p)}
              aria-haspopup="dialog"
              className="group flex h-full w-full press items-center gap-4 rounded-xl border bg-card p-4 text-left outline-none hover:border-primary/40 focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <AvatarPegawai nama={p.nama} foto={p.foto} className="size-16 shrink-0 text-lg" />
              <span className="min-w-0 flex-1">
                <span className="block leading-snug font-semibold group-hover:text-primary">
                  {p.nama}
                </span>
                <span className="mt-0.5 block text-sm text-muted-foreground">{p.jabatan}</span>
              </span>
              <ChevronRight
                className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 ease-(--ease-out) group-hover:translate-x-0.5 group-hover:text-primary"
                aria-hidden
              />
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
