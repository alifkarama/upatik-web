import { sistemDummy } from "@/data/dummy/sistem";
import { apiGet, apiGetOrNull, getStatistik } from "@/lib/api/server";
import { USE_DUMMY } from "@/lib/config/api";
import { cocok } from "@/lib/paginate";
import type { KategoriSistem, Sistem } from "@/types/sistem";

// API: GET /sistem?kategori=&q=&pic_id=&beranda=1 dan GET /sistem/{slug}.

const urut = (a: Sistem, b: Sistem) => a.urutan - b.urutan;

export async function getSistemList(filter?: {
  kategori?: KategoriSistem;
  q?: string;
}): Promise<Sistem[]> {
  if (!USE_DUMMY) return apiGet<Sistem[]>("/sistem", filter);
  return sistemDummy
    .filter((s) => !filter?.kategori || s.kategori === filter.kategori)
    .filter((s) => cocok(filter?.q, s.nama, s.deskripsi))
    .sort(urut);
}

export async function getSistemBySlug(slug: string): Promise<Sistem | null> {
  if (!USE_DUMMY) return apiGetOrNull<Sistem>(`/sistem/${encodeURIComponent(slug)}`);
  return sistemDummy.find((s) => s.slug === slug) ?? null;
}

export async function getSistemAksesCepat(): Promise<Sistem[]> {
  if (!USE_DUMMY) return apiGet<Sistem[]>("/sistem", { beranda: 1 });
  return sistemDummy.filter((s) => s.tampil_di_beranda).sort(urut);
}

export async function getSistemByPic(pegawaiId: number): Promise<Sistem[]> {
  if (!USE_DUMMY) return apiGet<Sistem[]>("/sistem", { pic_id: pegawaiId });
  return sistemDummy.filter((s) => s.pic_id === pegawaiId).sort(urut);
}

export async function getSistemCount(): Promise<number> {
  if (!USE_DUMMY) return (await getStatistik()).sistem;
  return sistemDummy.length;
}
