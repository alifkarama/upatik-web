import { layananDummy } from "@/data/dummy/layanan";
import { apiGet, getStatistik } from "@/lib/api/server";
import { USE_DUMMY } from "@/lib/config/api";
import type { Layanan } from "@/types/layanan";

// API: GET /layanan.

export async function getLayananList(): Promise<Layanan[]> {
  if (!USE_DUMMY) return apiGet<Layanan[]>("/layanan");
  return layananDummy;
}

export async function getLayananCount(): Promise<number> {
  if (!USE_DUMMY) return (await getStatistik()).layanan;
  return layananDummy.length;
}
