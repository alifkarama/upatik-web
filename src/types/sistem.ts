// Kontrak data entity Sistem (rancangan bagian 8).

export type StatusKelola = "dikelola_upatik" | "bukan_tanggung_jawab_upatik" | "dikelola_bersama";

export type KategoriSistem =
  "akademik" | "jaringan" | "email" | "infrastruktur" | "software_lisensi" | "lainnya";

export interface Sistem {
  id: number;
  slug: string;
  nama: string;
  deskripsi: string;
  kategori: KategoriSistem;
  status_kelola: StatusKelola;
  /** id Pegawai penanggung jawab (opsional). */
  pic_id: number | null;
  url_akses: string;
  tampil_di_beranda: boolean;
  /** URL logo (MinIO); null bila belum ada. */
  logo: string | null;
  urutan: number;
  updated_at: string;
}
