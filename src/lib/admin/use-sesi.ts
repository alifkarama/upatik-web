"use client";

import { useEffect, useSyncExternalStore } from "react";

import { apiFetch, EVENT_SESI_HABIS } from "@/lib/api/client";
import { USE_DUMMY } from "@/lib/config/api";
import type { User } from "@/types/user";

import { bacaSesi, mockLogin, mockLogout } from "./mock-auth";

// Sesi admin. Mode API: token Sanctum di cookie httpOnly (diatur route /api/auth/*), data user
// diambil dari /api/auth/me. Mode dummy (NEXT_PUBLIC_USE_DUMMY=true): sesi contoh di localStorage.

type Status = User | null | undefined;

let sesiApi: Status = undefined;
let memuat: Promise<void> | null = null;
const pendengar = new Set<() => void>();

function setSesiApi(v: Status) {
  sesiApi = v;
  pendengar.forEach((cb) => cb());
}

function muatSesiApi() {
  memuat ??= apiFetch<{ data: User }>("/auth/me")
    .then((r) => setSesiApi(r.data))
    .catch(() => setSesiApi(null))
    .finally(() => {
      memuat = null;
    });
  return memuat;
}

function subscribe(cb: () => void) {
  if (!USE_DUMMY) {
    pendengar.add(cb);
    const habis = () => setSesiApi(null);
    window.addEventListener(EVENT_SESI_HABIS, habis);
    return () => {
      pendengar.delete(cb);
      window.removeEventListener(EVENT_SESI_HABIS, habis);
    };
  }
  window.addEventListener("upatik-sesi", cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener("upatik-sesi", cb);
    window.removeEventListener("storage", cb);
  };
}

let cacheRaw: string | null = null;
let cacheUser: User | null = null;

function snapshot(): Status {
  if (!USE_DUMMY) return sesiApi;
  const raw = localStorage.getItem("upatik-admin:sesi");
  if (raw !== cacheRaw) {
    cacheRaw = raw;
    cacheUser = bacaSesi();
  }
  return cacheUser;
}

/**
 * Sesi admin saat ini. `undefined` selama render server / sebelum sesi diperiksa,
 * `null` bila belum login.
 */
export function useSesi(): Status {
  const sesi = useSyncExternalStore(subscribe, snapshot, () => undefined);
  useEffect(() => {
    if (!USE_DUMMY && sesiApi === undefined) void muatSesiApi();
  }, []);
  return sesi;
}

/** Masuk. Mengembalikan pesan galat, atau null bila berhasil. */
export async function login(email: string, password: string): Promise<string | null> {
  if (USE_DUMMY) return mockLogin(email, password) ? null : "Email atau kata sandi salah.";
  try {
    const r = await apiFetch<{ data: User }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email: email.trim(), password, device: "upatik-web" }),
    });
    setSesiApi(r.data);
    return null;
  } catch (e) {
    const err = e as { status?: number; errors?: Record<string, string[]>; message: string };
    if (err.status === 422) return err.errors?.email?.[0] ?? "Email atau kata sandi salah.";
    return err.message;
  }
}

export async function logout() {
  if (USE_DUMMY) return mockLogout();
  await apiFetch("/auth/logout", { method: "POST" }).catch(() => undefined);
  setSesiApi(null);
}
