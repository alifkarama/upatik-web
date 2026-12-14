import { informasiDummy } from "@/data/dummy/informasi";
import { cocok, paginate } from "@/lib/paginate";
import type { Paginated } from "@/types/api";
import type { Informasi, TipeInformasi } from "@/types/informasi";

// TODO Fase 11: ganti dengan GET /api/informasi?tipe=&q=&page= dan GET /api/informasi/{slug}.

const terbaru = (a: Informasi, b: Informasi) => b.tanggal_publish.localeCompare(a.tanggal_publish);

export async function getInformasiList(filter?: {
  tipe?: TipeInformasi;
  q?: string;
  page?: number;
  per_page?: number;
}): Promise<Paginated<Informasi>> {
  const items = informasiDummy
    .filter((i) => !filter?.tipe || i.tipe === filter.tipe)
    .filter((i) => cocok(filter?.q, i.judul))
    .sort(terbaru);
  return paginate(items, filter?.page, filter?.per_page ?? 6);
}

export async function getInformasiTerbaru(jumlah = 3): Promise<Informasi[]> {
  return [...informasiDummy].sort(terbaru).slice(0, jumlah);
}

export async function getInformasiBySlug(slug: string): Promise<Informasi | null> {
  return informasiDummy.find((i) => i.slug === slug) ?? null;
}

export async function getInformasiCount(): Promise<number> {
  return informasiDummy.length;
}

export async function getAllInformasi(): Promise<Informasi[]> {
  return [...informasiDummy].sort(terbaru);
}
