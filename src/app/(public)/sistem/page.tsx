import type { Metadata } from "next";
import Link from "next/link";

import { FilterChips } from "@/components/common/filter-chips";
import { SearchBox } from "@/components/common/search-box";
import { StatusKelolaBadge } from "@/components/common/status-kelola-badge";
import { PageHeader } from "@/components/layout/page-header";
import { SistemList } from "@/features/public/sistem/components/sistem-list";
import { LABEL_KATEGORI_SISTEM } from "@/lib/config/label";
import { STATUS_KELOLA } from "@/lib/config/status-kelola";
import { ambilParam, buatUrl } from "@/lib/url";
import { getSistemList } from "@/services/sistem";
import type { KategoriSistem, StatusKelola } from "@/types/sistem";

export const metadata: Metadata = {
  title: "Katalog Sistem",
  description:
    "Daftar sistem informasi kampus beserta status pengelolaan, penanggung jawab, dan tautan akses.",
};

export default async function SistemPage({ searchParams }: PageProps<"/sistem">) {
  const sp = await searchParams;
  const q = ambilParam(sp.q);
  const kategoriParam = ambilParam(sp.kategori);
  const kategori =
    kategoriParam && kategoriParam in LABEL_KATEGORI_SISTEM
      ? (kategoriParam as KategoriSistem)
      : undefined;

  const [items, semua] = await Promise.all([getSistemList({ kategori, q }), getSistemList()]);
  // Kategori tanpa sistem disembunyikan (kecuali sedang dipilih lewat URL).
  const options = (Object.keys(LABEL_KATEGORI_SISTEM) as KategoriSistem[])
    .map((k) => ({
      value: k,
      label: LABEL_KATEGORI_SISTEM[k],
      jumlah: semua.filter((s) => s.kategori === k).length,
    }))
    .filter((o) => o.jumlah > 0 || o.value === kategori);

  return (
    <>
      <PageHeader
        title="Katalog Sistem"
        description="Sistem informasi kampus beserta status pengelolaannya. Perhatikan status kelola untuk mengetahui siapa yang bertanggung jawab."
        breadcrumb={[{ label: "Sistem" }]}
      />
      <div className="container-page space-y-8 py-10">
        <div className="space-y-4 rounded-2xl border bg-card p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <FilterChips
              label="Filter kategori sistem"
              options={options}
              aktif={kategori}
              buatHref={(v) => buatUrl("/sistem", { kategori: v, q })}
            />
            <div className="lg:w-80 lg:shrink-0">
              <SearchBox
                defaultValue={q}
                placeholder="Cari sistem…"
                label="Cari sistem"
                hidden={{ kategori }}
              />
            </div>
          </div>
          <section aria-labelledby="keterangan-status" className="border-t pt-4">
            <h2 id="keterangan-status" className="text-eyebrow text-muted-foreground">
              Arti status kelola
            </h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-3">
              {(Object.keys(STATUS_KELOLA) as StatusKelola[]).map((k) => (
                <li key={k} className="space-y-1.5">
                  <StatusKelolaBadge status={k} />
                  <p className="text-xs text-muted-foreground">{STATUS_KELOLA[k].deskripsi}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-muted-foreground" aria-live="polite">
              Menampilkan <span className="font-semibold text-foreground">{items.length}</span>{" "}
              sistem
              {kategori ? ` kategori ${LABEL_KATEGORI_SISTEM[kategori]}` : ""}
              {q ? ` untuk "${q}"` : ""}
            </p>
            {(kategori || q) && (
              <Link
                href="/sistem"
                className="text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                Hapus filter
              </Link>
            )}
          </div>
          <SistemList items={items} />
        </div>
      </div>
    </>
  );
}
