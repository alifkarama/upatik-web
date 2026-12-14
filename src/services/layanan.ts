import { layananDummy } from "@/data/dummy/layanan";
import type { Layanan } from "@/types/layanan";

// TODO Fase 11: ganti dengan GET /api/layanan.

export async function getLayananList(): Promise<Layanan[]> {
  return layananDummy;
}

export async function getLayananCount(): Promise<number> {
  return layananDummy.length;
}
