import type { Metadata } from "next";

import { FilterChips } from "@/components/common/filter-chips";
import { SearchBox } from "@/components/common/search-box";
import { PageHeader } from "@/components/layout/page-header";
import { DownloadList } from "@/features/public/download/components/download-list";
import { LABEL_KATEGORI_DOWNLOAD } from "@/lib/config/label";
import { ambilParam, buatUrl } from "@/lib/url";
import { getDownloadList } from "@/services/download";
import type { KategoriDownload } from "@/types/download";

export const metadata: Metadata = {
  title: "Download",
  description: "Formulir, panduan, template, dan kebijakan TIK resmi UPA TIK.",
};

export default async function DownloadPage({ searchParams }: PageProps<"/download">) {
  const sp = await searchParams;
  const q = ambilParam(sp.q);
  const katParam = ambilParam(sp.kategori);
  const kategori =
    katParam && katParam in LABEL_KATEGORI_DOWNLOAD ? (katParam as KategoriDownload) : undefined;
  const [items, semua] = await Promise.all([getDownloadList({ kategori, q }), getDownloadList()]);

  return (
    <>
      <PageHeader
        title="Download"
        description="Dokumen resmi UPA TIK: formulir, panduan, template, dan kebijakan TIK."
        breadcrumb={[{ label: "Download" }]}
      />
      <div className="container-page space-y-6 py-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <FilterChips
            label="Filter kategori dokumen"
            options={(Object.keys(LABEL_KATEGORI_DOWNLOAD) as KategoriDownload[]).map((k) => ({
              value: k,
              label: LABEL_KATEGORI_DOWNLOAD[k],
              jumlah: semua.filter((d) => d.kategori === k).length,
            }))}
            aktif={kategori}
            buatHref={(v) => buatUrl("/download", { kategori: v, q })}
          />
          <SearchBox
            defaultValue={q}
            placeholder="Cari dokumen…"
            label="Cari dokumen"
            hidden={{ kategori }}
          />
        </div>
        <DownloadList items={items} />
      </div>
    </>
  );
}
