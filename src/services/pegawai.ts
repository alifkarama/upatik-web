import { pegawaiDummy } from "@/data/dummy/pegawai";
import { apiGet, apiGetOrNull, getStatistik } from "@/lib/api/server";
import { USE_DUMMY } from "@/lib/config/api";
import type { Pegawai } from "@/types/pegawai";

// API: GET /pegawai dan GET /pegawai/{slug}.

const urut = (a: Pegawai, b: Pegawai) => a.level - b.level || a.urutan - b.urutan;

export async function getPegawaiList(): Promise<Pegawai[]> {
  if (!USE_DUMMY) return apiGet<Pegawai[]>("/pegawai");
  return [...pegawaiDummy].sort(urut);
}

export async function getPegawaiBySlug(slug: string): Promise<Pegawai | null> {
  if (!USE_DUMMY) return apiGetOrNull<Pegawai>(`/pegawai/${encodeURIComponent(slug)}`);
  return pegawaiDummy.find((p) => p.slug === slug) ?? null;
}

export async function getPegawaiById(id: number | null): Promise<Pegawai | null> {
  if (id == null) return null;
  const daftar = USE_DUMMY ? pegawaiDummy : await getPegawaiList();
  return daftar.find((p) => p.id === id) ?? null;
}

export async function getPegawaiCount(): Promise<number> {
  if (!USE_DUMMY) return (await getStatistik()).pegawai;
  return pegawaiDummy.length;
}
