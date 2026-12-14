"use client";

import { useCallback, useSyncExternalStore } from "react";

// STATE CRUD SISI KLIEN (Fase 9). Data awal datang dari services (dummy), lalu perubahan
// disimpan di localStorage agar bertahan saat halaman dimuat ulang.
// Fase 11: ganti isi fungsi create/update/remove dengan pemanggilan API Laravel.

const PREFIX = "upatik-admin:data:";

function baca<T>(key: string): T | undefined {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? (JSON.parse(raw) as T) : undefined;
  } catch {
    return undefined;
  }
}

function tulis<T>(key: string, value: T) {
  localStorage.setItem(PREFIX + key, JSON.stringify(value));
  window.dispatchEvent(new CustomEvent("upatik-data", { detail: key }));
}

const cache = new Map<string, { raw: string | null; value: unknown }>();

function subscribe(cb: () => void) {
  window.addEventListener("upatik-data", cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener("upatik-data", cb);
    window.removeEventListener("storage", cb);
  };
}

/** Nilai tunggal (mis. pengaturan situs, konten profil) yang tersimpan di browser. */
export function usePersistedState<T>(key: string, initial: T) {
  const getSnapshot = useCallback((): T => {
    const raw = localStorage.getItem(PREFIX + key);
    const c = cache.get(key);
    if (c && c.raw === raw) return (raw === null ? initial : c.value) as T;
    const value = raw === null ? initial : (baca<T>(key) ?? initial);
    cache.set(key, { raw, value });
    return value;
  }, [key, initial]);

  const value = useSyncExternalStore(subscribe, getSnapshot, () => initial);

  const simpan = useCallback((next: T) => tulis(key, next), [key]);

  const reset = useCallback(() => {
    localStorage.removeItem(PREFIX + key);
    window.dispatchEvent(new CustomEvent("upatik-data", { detail: key }));
  }, [key]);

  return { value, simpan, reset };
}

/** Koleksi entity dengan id numerik: create, update, remove. */
export function useCrudStore<T extends { id: number }>(key: string, initial: T[]) {
  const { value: items, simpan, reset } = usePersistedState<T[]>(key, initial);

  const create = useCallback(
    (data: Omit<T, "id">) => {
      const id = items.reduce((max, i) => Math.max(max, i.id), 0) + 1;
      const baru = { ...data, id } as T;
      simpan([...items, baru]);
      return baru;
    },
    [items, simpan],
  );

  const update = useCallback(
    (id: number, data: Partial<T>) => {
      simpan(items.map((i) => (i.id === id ? { ...i, ...data, id } : i)));
    },
    [items, simpan],
  );

  const remove = useCallback(
    (id: number) => {
      simpan(items.filter((i) => i.id !== id));
    },
    [items, simpan],
  );

  /** Ganti seluruh koleksi sekaligus (untuk perubahan beberapa item dalam satu langkah). */
  const replaceAll = simpan;

  return { items, create, update, remove, replaceAll, reset };
}

/** Hapus semua data admin yang tersimpan di browser (kembali ke dummy data awal). */
export function resetSemuaData() {
  Object.keys(localStorage)
    .filter((k) => k.startsWith(PREFIX))
    .forEach((k) => localStorage.removeItem(k));
  window.location.reload();
}
