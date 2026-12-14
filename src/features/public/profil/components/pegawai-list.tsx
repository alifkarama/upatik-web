import { EmptyState } from "@/components/common/empty-state";
import { LABEL_KATEGORI_JABATAN } from "@/lib/config/label";
import type { KategoriJabatan, Pegawai } from "@/types/pegawai";

import { PegawaiCard } from "./pegawai-card";

const URUTAN: KategoriJabatan[] = ["kepala_unit", "koordinator", "staf"];

/** Direktori pegawai, dikelompokkan per kategori jabatan. */
export function PegawaiList({ items }: { items: Pegawai[] }) {
  if (items.length === 0) return <EmptyState title="Belum ada data pegawai" />;
  return (
    <div className="space-y-10">
      {URUTAN.map((kat) => {
        const kelompok = items.filter((p) => p.kategori_jabatan === kat);
        if (kelompok.length === 0) return null;
        return (
          <section key={kat} aria-labelledby={`kat-${kat}`}>
            <h2 id={`kat-${kat}`} className="text-h4">
              {LABEL_KATEGORI_JABATAN[kat]}
            </h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {kelompok.map((p) => (
                <li key={p.id}>
                  <PegawaiCard pegawai={p} className="h-full" />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
