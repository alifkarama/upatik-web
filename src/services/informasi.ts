import { informasiDummy } from "@/data/dummy/informasi";
import { apiGet, apiGetOrNull, apiGetRaw, getStatistik } from "@/lib/api/server";
import { USE_DUMMY } from "@/lib/config/api";
import { cocok, paginate } from "@/lib/paginate";
import type { Paginated } from "@/types/api";
import type { Informasi, TipeInformasi } from "@/types/informasi";

// API: GET /informasi?tipe=&q=&page=&per_page= (Paginated) dan GET /informasi/{slug}.
// Daftar lengkap untuk admin: GET /admin/informasi (token dari cookie).

const terbaru = (a: Informasi, b: Informasi) => b.tanggal_publish.localeCompare(a.tanggal_publish);

export async function getInformasiList(filter?: {
  tipe?: TipeInformasi;
  q?: string;
  page?: number;
  per_page?: number;
}): Promise<Paginated<Informasi>> {
  if (!USE_DUMMY) {
    return apiGetRaw<Paginated<Informasi>>("/informasi", { per_page: 6, ...filter });
  }
  const items = informasiDummy
    .filter((i) => !filter?.tipe || i.tipe === filter.tipe)
    .filter((i) => cocok(filter?.q, i.judul))
    .sort(terbaru);
  return paginate(items, filter?.page, filter?.per_page ?? 6);
}

export async function getInformasiTerbaru(jumlah = 3): Promise<Informasi[]> {
  if (!USE_DUMMY) return (await getInformasiList({ per_page: jumlah })).data;
  return [...informasiDummy].sort(terbaru).slice(0, jumlah);
}

export async function getInformasiBySlug(slug: string): Promise<Informasi | null> {
  if (!USE_DUMMY) return apiGetOrNull<Informasi>(`/informasi/${encodeURIComponent(slug)}`);
  return informasiDummy.find((i) => i.slug === slug) ?? null;
}

export async function getInformasiCount(): Promise<number> {
  if (!USE_DUMMY) return (await getStatistik()).informasi;
  return informasiDummy.length;
}

export async function getAllInformasi(): Promise<Informasi[]> {
  if (!USE_DUMMY) {
    return apiGet<Informasi[]>("/admin/informasi", undefined, { admin: true }).catch(() => []);
  }
  return [...informasiDummy].sort(terbaru);
}
