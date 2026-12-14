import { downloadDummy } from "@/data/dummy/download";
import { apiGet, getStatistik } from "@/lib/api/server";
import { USE_DUMMY } from "@/lib/config/api";
import { cocok } from "@/lib/paginate";
import type { Download, KategoriDownload } from "@/types/download";

// API: GET /download?kategori=&q=. Dummy dipakai bila NEXT_PUBLIC_USE_DUMMY=true.

export async function getDownloadList(filter?: {
  kategori?: KategoriDownload;
  q?: string;
}): Promise<Download[]> {
  if (!USE_DUMMY) return apiGet<Download[]>("/download", filter);
  return downloadDummy
    .filter((d) => !filter?.kategori || d.kategori === filter.kategori)
    .filter((d) => cocok(filter?.q, d.judul))
    .sort((a, b) => b.updated_at.localeCompare(a.updated_at));
}

export async function getDownloadCount(): Promise<number> {
  if (!USE_DUMMY) return (await getStatistik()).download;
  return downloadDummy.length;
}
