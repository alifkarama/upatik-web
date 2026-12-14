import { kontenProfilDummy } from "@/data/dummy/konten";
import type { KontenProfil, KontenProfilKey } from "@/types/konten";

// TODO Fase 11: ganti dengan GET /api/konten dan GET /api/konten/{key}.

export async function getKontenProfil(): Promise<KontenProfil> {
  return kontenProfilDummy;
}

export async function getKonten(key: KontenProfilKey): Promise<string> {
  return kontenProfilDummy[key];
}
