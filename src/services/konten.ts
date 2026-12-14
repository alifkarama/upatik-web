import { kontenProfilDummy } from "@/data/dummy/konten";
import { apiGet } from "@/lib/api/server";
import { USE_DUMMY } from "@/lib/config/api";
import type { KontenProfil, KontenProfilKey } from "@/types/konten";

// API: GET /konten dan GET /konten/{key}.

export async function getKontenProfil(): Promise<KontenProfil> {
  if (!USE_DUMMY) return apiGet<KontenProfil>("/konten");
  return kontenProfilDummy;
}

export async function getKonten(key: KontenProfilKey): Promise<string> {
  if (!USE_DUMMY) return (await apiGet<{ key: string; value: string }>(`/konten/${key}`)).value;
  return kontenProfilDummy[key];
}
