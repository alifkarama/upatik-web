import { sistemDummy } from "@/data/dummy/sistem";
import { cocok } from "@/lib/paginate";
import type { KategoriSistem, Sistem } from "@/types/sistem";

// TODO Fase 11: ganti dengan GET /api/sistem?kategori=&q= dan GET /api/sistem/{slug}.

const urut = (a: Sistem, b: Sistem) => a.urutan - b.urutan;

export async function getSistemList(filter?: {
  kategori?: KategoriSistem;
  q?: string;
}): Promise<Sistem[]> {
  return sistemDummy
    .filter((s) => !filter?.kategori || s.kategori === filter.kategori)
    .filter((s) => cocok(filter?.q, s.nama, s.deskripsi))
    .sort(urut);
}

export async function getSistemBySlug(slug: string): Promise<Sistem | null> {
  return sistemDummy.find((s) => s.slug === slug) ?? null;
}

export async function getSistemAksesCepat(): Promise<Sistem[]> {
  return sistemDummy.filter((s) => s.tampil_di_beranda).sort(urut);
}

export async function getSistemByPic(pegawaiId: number): Promise<Sistem[]> {
  return sistemDummy.filter((s) => s.pic_id === pegawaiId).sort(urut);
}

export async function getSistemCount(): Promise<number> {
  return sistemDummy.length;
}
