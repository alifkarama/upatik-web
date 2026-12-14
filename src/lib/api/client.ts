"use client";

import { galatDariRespons } from "./error";

/** Event saat API membalas 401: sesi admin dianggap habis (lihat use-sesi). */
export const EVENT_SESI_HABIS = "upatik-sesi-habis";

/**
 * Panggil route Next.js /api/* (BFF) dari browser. Mengembalikan JSON utuh, atau null untuk 204.
 * Gagal → ApiError (pesan, status, errors validasi).
 */
export async function apiFetch<T = unknown>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  if (typeof init.body === "string") headers.set("Content-Type", "application/json");
  const res = await fetch(`/api${path}`, { ...init, headers, credentials: "same-origin" });
  if (res.status === 401 && path !== "/auth/login") {
    window.dispatchEvent(new Event(EVENT_SESI_HABIS));
  }
  if (!res.ok) throw await galatDariRespons(res);
  return (res.status === 204 ? null : await res.json()) as T;
}
