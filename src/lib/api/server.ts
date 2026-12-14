// Hanya untuk server (memakai next/headers). Jangan diimpor dari komponen "use client".
import { cookies } from "next/headers";

import { API_URL, TOKEN_COOKIE } from "@/lib/config/api";

import { galatDariRespons } from "./error";

type Query = Record<string, string | number | boolean | undefined | null>;

function buatUrl(path: string, query?: Query) {
  const url = new URL(`${API_URL}${path}`);
  for (const [k, v] of Object.entries(query ?? {})) {
    if (v !== undefined && v !== null && v !== "") url.searchParams.set(k, String(v));
  }
  return url;
}

/**
 * GET ke API Laravel dari server Next.js, selalu data terbaru (tanpa cache) agar perubahan admin
 * langsung tampil. Mengembalikan JSON utuh ({ data, ... }).
 */
export async function apiGetRaw<T>(
  path: string,
  query?: Query,
  opts: { admin?: boolean } = {},
): Promise<T> {
  const headers: Record<string, string> = { Accept: "application/json" };
  if (opts.admin) {
    const token = (await cookies()).get(TOKEN_COOKIE)?.value;
    if (token) headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch(buatUrl(path, query), { headers, cache: "no-store" });
  if (!res.ok) throw await galatDariRespons(res);
  return res.json() as Promise<T>;
}

/** GET yang mengembalikan isi `data`. */
export async function apiGet<T>(path: string, query?: Query, opts?: { admin?: boolean }) {
  return (await apiGetRaw<{ data: T }>(path, query, opts)).data;
}

/** Seperti apiGet, tetapi 404 menjadi null. */
export async function apiGetOrNull<T>(path: string): Promise<T | null> {
  try {
    return await apiGet<T>(path);
  } catch (e) {
    if (e instanceof Error && "status" in e && e.status === 404) return null;
    throw e;
  }
}

/** Jumlah data per entity untuk statistik (satu panggilan GET /statistik). */
export async function getStatistik() {
  return apiGet<
    Record<"pegawai" | "sistem" | "layanan" | "informasi" | "download" | "faq", number>
  >("/statistik");
}
