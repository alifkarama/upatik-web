"use client";

import { userDummy } from "@/data/dummy/user";
import type { User } from "@/types/user";

// MOCK AUTH (Fase 7–9). Sesi disimpan di localStorage browser.
// Fase 11: ganti dengan login ke Laravel (token Sanctum) dan pemeriksaan di proxy.ts / server.

const KEY = "upatik-admin:sesi";
/** Kata sandi contoh untuk semua akun dummy. */
export const MOCK_PASSWORD = "admin123";

export function mockLogin(email: string, password: string): User | null {
  const user = userDummy.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
  if (!user || password !== MOCK_PASSWORD) return null;
  localStorage.setItem(KEY, JSON.stringify(user));
  window.dispatchEvent(new Event("upatik-sesi"));
  return user;
}

export function mockLogout() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new Event("upatik-sesi"));
}

export function bacaSesi(): User | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}
