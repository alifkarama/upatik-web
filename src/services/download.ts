import { downloadDummy } from "@/data/dummy/download";
import { cocok } from "@/lib/paginate";
import type { Download, KategoriDownload } from "@/types/download";

// TODO Fase 11: ganti dengan GET /api/download?kategori=&q=.

export async function getDownloadList(filter?: {
  kategori?: KategoriDownload;
  q?: string;
}): Promise<Download[]> {
  return downloadDummy
    .filter((d) => !filter?.kategori || d.kategori === filter.kategori)
    .filter((d) => cocok(filter?.q, d.judul))
    .sort((a, b) => b.updated_at.localeCompare(a.updated_at));
}

export async function getDownloadCount(): Promise<number> {
  return downloadDummy.length;
}
