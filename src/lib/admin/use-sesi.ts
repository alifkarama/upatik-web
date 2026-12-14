"use client";

import { useSyncExternalStore } from "react";

import type { User } from "@/types/user";

import { bacaSesi } from "./mock-auth";

function subscribe(cb: () => void) {
  window.addEventListener("upatik-sesi", cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener("upatik-sesi", cb);
    window.removeEventListener("storage", cb);
  };
}

let cacheRaw: string | null = null;
let cacheUser: User | null = null;

function snapshot(): User | null {
  const raw = localStorage.getItem("upatik-admin:sesi");
  if (raw !== cacheRaw) {
    cacheRaw = raw;
    cacheUser = bacaSesi();
  }
  return cacheUser;
}

/**
 * Sesi admin saat ini. `undefined` selama render server / sebelum hidrasi,
 * `null` bila belum login.
 */
export function useSesi(): User | null | undefined {
  return useSyncExternalStore(subscribe, snapshot, () => undefined);
}
