"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

import { apiFetch } from "@/lib/api/client";
import { USE_DUMMY } from "@/lib/config/api";

import { ambilFile } from "./file-registry";

// STATE CRUD PANEL ADMIN.
// - Mode API (bawaan): data dimuat dari /api/admin/<entity> (diteruskan ke Laravel), dan
//   create/update/remove langsung memanggil API. File (foto, logo, thumbnail, dokumen) dikirim
//   sebagai multipart. Galat validasi dilempar sebagai ApiError agar tampil di form.
// - Mode dummy (NEXT_PUBLIC_USE_DUMMY=true): data awal dari services (dummy), perubahan disimpan
//   di localStorage agar bertahan saat halaman dimuat ulang.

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
function usePersistedStateLokal<T>(key: string, initial: T) {
  const getSnapshot = useCallback((): T => {
    const raw = localStorage.getItem(PREFIX + key);
    const c = cache.get(key);
    if (c && c.raw === raw) return (raw === null ? initial : c.value) as T;
    const value = raw === null ? initial : (baca<T>(key) ?? initial);
    cache.set(key, { raw, value });
    return value;
  }, [key, initial]);

  const value = useSyncExternalStore(subscribe, getSnapshot, () => initial);

  const simpan = useCallback(async (next: T) => tulis(key, next), [key]);

  const reset = useCallback(() => {
    localStorage.removeItem(PREFIX + key);
    window.dispatchEvent(new CustomEvent("upatik-data", { detail: key }));
  }, [key]);

  return { value, simpan, reset, memuat: false, galat: null as string | null };
}

/** Koleksi entity dengan id numerik (mode dummy, localStorage). */
function useCrudStoreLokal<T extends { id: number }>(key: string, initial: T[]) {
  const { value: items, simpan, reset } = usePersistedStateLokal<T[]>(key, initial);

  const create = useCallback(
    async (data: Omit<T, "id">) => {
      const id = items.reduce((max, i) => Math.max(max, i.id), 0) + 1;
      const baru = { ...data, id } as T;
      await simpan([...items, baru]);
      return baru;
    },
    [items, simpan],
  );

  const update = useCallback(
    async (id: number, data: Partial<T>) => {
      await simpan(items.map((i) => (i.id === id ? { ...i, ...data, id } : i)));
    },
    [items, simpan],
  );

  const remove = useCallback(
    async (id: number) => {
      await simpan(items.filter((i) => i.id !== id));
    },
    [items, simpan],
  );

  /** Ganti seluruh koleksi sekaligus (untuk perubahan beberapa item dalam satu langkah). */
  const replaceAll = simpan;

  return { items, create, update, remove, replaceAll, reset, memuat: false, galat: null };
}

/** Hapus semua data admin yang tersimpan di browser (kembali ke dummy data awal). */
export function resetSemuaData() {
  Object.keys(localStorage)
    .filter((k) => k.startsWith(PREFIX))
    .forEach((k) => localStorage.removeItem(k));
  window.location.reload();
}

// ---------------------------------------------------------------------------------------------
// Mode API

/** Endpoint admin per kunci store, dan field file → nama field upload di Laravel. */
const ENTITAS: Record<string, { path: string; file?: Record<string, string> }> = {
  pegawai: { path: "pegawai", file: { foto: "foto" } },
  sistem: { path: "sistem", file: { logo: "logo" } },
  layanan: { path: "layanan" },
  informasi: { path: "informasi", file: { thumbnail: "thumbnail" } },
  download: { path: "download", file: { file_url: "file" } },
  faq: { path: "faq" },
  pengguna: { path: "users" },
};

/** Field yang diisi server (tidak dikirim). */
const DIABAIKAN = new Set(["id", "updated_at", "file_size"]);

interface Entri {
  nilai: unknown;
  memuat: boolean;
  galat: string | null;
  dimuat: boolean;
}

const KOSONG: Entri = { nilai: undefined, memuat: false, galat: null, dimuat: false };
const storeApi = new Map<string, Entri>();
const pendengarApi = new Map<string, Set<() => void>>();

function setEntri(key: string, ubah: Partial<Entri>) {
  storeApi.set(key, { ...(storeApi.get(key) ?? KOSONG), ...ubah });
  pendengarApi.get(key)?.forEach((cb) => cb());
}

function useEntri(key: string): Entri {
  const subscribe = useCallback(
    (cb: () => void) => {
      const set = pendengarApi.get(key) ?? new Set();
      set.add(cb);
      pendengarApi.set(key, set);
      return () => set.delete(cb);
    },
    [key],
  );
  return useSyncExternalStore(
    subscribe,
    () => storeApi.get(key) ?? KOSONG,
    () => KOSONG,
  );
}

async function muat(key: string, path: string) {
  const e = storeApi.get(key);
  if (e?.memuat || e?.dimuat) return;
  setEntri(key, { memuat: true, galat: null });
  try {
    const r = await apiFetch<{ data: unknown }>(path);
    setEntri(key, { nilai: r.data, memuat: false, dimuat: true });
  } catch (err) {
    setEntri(key, { memuat: false, galat: (err as Error).message });
  }
}

/**
 * Susun body permintaan. Tanpa file baru → JSON. Ada file baru → multipart (array jadi key[],
 * boolean jadi 1/0, null jadi kosong). File yang dikosongkan → hapus_<field>=1.
 */
function buatBody(
  data: Record<string, unknown>,
  lama: Record<string, unknown> | undefined,
  fileMap: Record<string, string> = {},
) {
  const field: Record<string, unknown> = {};
  const file: [string, File][] = [];
  for (const [k, v] of Object.entries(data)) {
    if (DIABAIKAN.has(k)) continue;
    if (k === "password" && !v) continue;
    const target = fileMap[k];
    if (!target) {
      field[k] = v;
      continue;
    }
    if (typeof v === "string" && v.startsWith("data:")) {
      const f = ambilFile(v);
      if (f) file.push([target, f]);
    } else if (k === "file_url") {
      // Download: tautan eksternal (bukan upload) dikirim sebagai file_url.
      if (typeof v === "string" && v && v !== lama?.file_url) {
        field.file_url = v;
        if (data.file_size) field.file_size = data.file_size;
      }
    } else if (!v && lama?.[k]) {
      field[`hapus_${k}`] = true;
    }
  }
  if (file.length === 0) return { body: JSON.stringify(field), multipart: false };
  const fd = new FormData();
  for (const [k, v] of Object.entries(field)) {
    if (Array.isArray(v)) v.forEach((x) => fd.append(`${k}[]`, String(x)));
    else if (typeof v === "boolean") fd.append(k, v ? "1" : "0");
    else fd.append(k, v == null ? "" : String(v));
  }
  for (const [k, f] of file) fd.append(k, f);
  return { body: fd, multipart: true };
}

function useCrudStoreApi<T extends { id: number }>(key: string, initial: T[]) {
  const cfg = ENTITAS[key];
  const path = `/admin/${cfg.path}`;
  const entri = useEntri(key);
  const items = (entri.nilai as T[] | undefined) ?? initial;

  useEffect(() => {
    void muat(key, path);
  }, [key, path]);

  const ambil = () => ((storeApi.get(key)?.nilai as T[] | undefined) ?? initial) as T[];

  const create = useCallback(
    async (data: Omit<T, "id">) => {
      const { body } = buatBody(data as Record<string, unknown>, undefined, cfg.file);
      const r = await apiFetch<{ data: T }>(path, { method: "POST", body });
      setEntri(key, { nilai: [...ambil(), r.data] });
      return r.data;
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key, path, initial],
  );

  const update = useCallback(
    async (id: number, data: Partial<T>) => {
      const lama = ambil().find((i) => i.id === id) as Record<string, unknown> | undefined;
      const { body, multipart } = buatBody(data as Record<string, unknown>, lama, cfg.file);
      if (multipart) (body as FormData).append("_method", "PUT");
      const r = await apiFetch<{ data: T }>(`${path}/${id}`, {
        method: multipart ? "POST" : "PUT",
        body,
      });
      setEntri(key, { nilai: ambil().map((i) => (i.id === id ? r.data : i)) });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key, path, initial],
  );

  const remove = useCallback(
    async (id: number) => {
      await apiFetch(`${path}/${id}`, { method: "DELETE" });
      setEntri(key, { nilai: ambil().filter((i) => i.id !== id) });
      // Hapus bisa mengubah entity lain di server (mis. pic_id sistem), jadi muat ulang yang terkait.
      for (const k of storeApi.keys()) if (k !== key) setEntri(k, { dimuat: false });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key, path, initial],
  );

  const replaceAll = useCallback((next: T[]) => setEntri(key, { nilai: next }), [key]);
  const reset = useCallback(() => setEntri(key, { dimuat: false, nilai: undefined }), [key]);

  return {
    items,
    create,
    update,
    remove,
    replaceAll,
    reset,
    memuat: entri.memuat,
    galat: entri.galat,
  };
}

/** Endpoint simpan untuk nilai tunggal. */
const NILAI_TUNGGAL: Record<string, string> = {
  konten: "/admin/konten",
  pengaturan: "/admin/pengaturan",
};

function usePersistedStateApi<T>(key: string, initial: T) {
  const entri = useEntri(`nilai:${key}`);
  const value = (entri.nilai as T | undefined) ?? initial;
  const simpan = useCallback(
    async (next: T) => {
      const r = await apiFetch<{ data: T }>(NILAI_TUNGGAL[key], {
        method: "PUT",
        body: JSON.stringify(next),
      });
      setEntri(`nilai:${key}`, { nilai: r.data });
    },
    [key],
  );
  const reset = useCallback(() => setEntri(`nilai:${key}`, { nilai: undefined }), [key]);
  return { value, simpan, reset, memuat: false, galat: null as string | null };
}

/** Nilai tunggal (pengaturan situs, konten profil). `simpan` mengembalikan Promise. */
export const usePersistedState = USE_DUMMY ? usePersistedStateLokal : usePersistedStateApi;

/** Koleksi entity dengan id numerik: create, update, remove (semuanya Promise). */
export const useCrudStore = USE_DUMMY ? useCrudStoreLokal : useCrudStoreApi;
