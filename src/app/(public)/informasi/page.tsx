import type { Metadata } from "next";

import { FilterChips } from "@/components/common/filter-chips";
import { PaginationNav } from "@/components/common/pagination-nav";
import { SearchBox } from "@/components/common/search-box";
import { PageHeader } from "@/components/layout/page-header";
import { InformasiList } from "@/features/public/informasi/components/informasi-list";
import { LABEL_TIPE_INFORMASI } from "@/lib/config/label";
import { ambilParam, buatUrl } from "@/lib/url";
import { getInformasiList } from "@/services/informasi";
import type { TipeInformasi } from "@/types/informasi";

export const metadata: Metadata = {
  title: "Informasi",
  description: "Berita dan pengumuman terbaru dari UPA TIK Politeknik Negeri Bali.",
};

export default async function InformasiPage({ searchParams }: PageProps<"/informasi">) {
  const sp = await searchParams;
  const q = ambilParam(sp.q);
  const tipeParam = ambilParam(sp.tipe);
  const tipe =
    tipeParam && tipeParam in LABEL_TIPE_INFORMASI ? (tipeParam as TipeInformasi) : undefined;
  const page = Number(ambilParam(sp.page)) || 1;

  const hasil = await getInformasiList({ tipe, q, page });

  return (
    <>
      <PageHeader
        title="Informasi"
        description="Berita kegiatan dan pengumuman resmi UPA TIK."
        breadcrumb={[{ label: "Informasi" }]}
      />
      <div className="container-page space-y-8 py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <FilterChips
            label="Filter tipe informasi"
            options={(Object.keys(LABEL_TIPE_INFORMASI) as TipeInformasi[]).map((t) => ({
              value: t,
              label: LABEL_TIPE_INFORMASI[t],
            }))}
            aktif={tipe}
            buatHref={(v) => buatUrl("/informasi", { tipe: v, q })}
          />
          <SearchBox
            defaultValue={q}
            placeholder="Cari judul…"
            label="Cari informasi"
            hidden={{ tipe }}
          />
        </div>
        <InformasiList items={hasil.data} />
        <PaginationNav
          page={hasil.page}
          totalPages={hasil.total_pages}
          buatHref={(p) => buatUrl("/informasi", { tipe, q, page: p > 1 ? p : undefined })}
        />
      </div>
    </>
  );
}
