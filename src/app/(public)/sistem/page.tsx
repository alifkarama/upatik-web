import type { Metadata } from "next";

import { FilterChips } from "@/components/common/filter-chips";
import { SearchBox } from "@/components/common/search-box";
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
  const options = (Object.keys(LABEL_KATEGORI_SISTEM) as KategoriSistem[]).map((k) => ({
    value: k,
    label: LABEL_KATEGORI_SISTEM[k],
    jumlah: semua.filter((s) => s.kategori === k).length,
  }));

  return (
    <>
      <PageHeader
        title="Katalog Sistem"
        description="Sistem informasi kampus beserta status pengelolaannya. Perhatikan status kelola untuk mengetahui siapa yang bertanggung jawab."
        breadcrumb={[{ label: "Sistem" }]}
      />
      <div className="container-page space-y-6 py-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <FilterChips
            label="Filter kategori sistem"
            options={options}
            aktif={kategori}
            buatHref={(v) => buatUrl("/sistem", { kategori: v, q })}
          />
          <SearchBox
            defaultValue={q}
            placeholder="Cari sistem…"
            label="Cari sistem"
            hidden={{ kategori }}
          />
        </div>
        <dl className="flex flex-wrap gap-x-6 gap-y-2 rounded-xl border bg-muted/50 p-4 text-sm">
          <dt className="sr-only">Keterangan status kelola</dt>
          {(Object.keys(STATUS_KELOLA) as StatusKelola[]).map((k) => (
            <dd key={k}>
              <span className="font-medium">{STATUS_KELOLA[k].label}:</span>{" "}
              <span className="text-muted-foreground">{STATUS_KELOLA[k].deskripsi}</span>
            </dd>
          ))}
        </dl>
        <p className="text-sm text-muted-foreground" aria-live="polite">
          Menampilkan {items.length} sistem
          {kategori ? ` kategori ${LABEL_KATEGORI_SISTEM[kategori]}` : ""}
          {q ? ` untuk "${q}"` : ""}.
        </p>
        <SistemList items={items} />
      </div>
    </>
  );
}
