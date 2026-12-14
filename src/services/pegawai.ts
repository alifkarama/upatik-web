import { pegawaiDummy } from "@/data/dummy/pegawai";
import type { Pegawai } from "@/types/pegawai";

// TODO Fase 11: ganti dengan GET /api/pegawai dan GET /api/pegawai/{slug}.

const urut = (a: Pegawai, b: Pegawai) => a.level - b.level || a.urutan - b.urutan;

export async function getPegawaiList(): Promise<Pegawai[]> {
  return [...pegawaiDummy].sort(urut);
}

export async function getPegawaiBySlug(slug: string): Promise<Pegawai | null> {
  return pegawaiDummy.find((p) => p.slug === slug) ?? null;
}

export async function getPegawaiById(id: number | null): Promise<Pegawai | null> {
  if (id == null) return null;
  return pegawaiDummy.find((p) => p.id === id) ?? null;
}

export async function getPegawaiCount(): Promise<number> {
  return pegawaiDummy.length;
}
