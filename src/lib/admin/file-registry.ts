"use client";

// FileInput menampilkan pratinjau berupa data URL. File aslinya dicatat di sini (kunci = data URL)
// agar saat disimpan ke API dikirim sebagai upload multipart, bukan teks data URL.
const daftar = new Map<string, File>();

export function daftarkanFile(dataUrl: string, file: File) {
  daftar.set(dataUrl, file);
}

export function ambilFile(dataUrl: string): File | undefined {
  return daftar.get(dataUrl);
}
