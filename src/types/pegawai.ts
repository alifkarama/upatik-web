// Kontrak data entity Pegawai (rancangan bagian 8).
// Struktur organisasi dibentuk dari parent_id (atasan langsung) + level.

export type KategoriJabatan = "kepala_unit" | "koordinator" | "staf";

export interface Pegawai {
  id: number;
  slug: string;
  nama: string;
  jabatan: string;
  kategori_jabatan: KategoriJabatan;
  /** id atasan langsung; null untuk puncak struktur (kepala unit). */
  parent_id: number | null;
  /** Tingkat di org chart, 1 = puncak. */
  level: number;
  bidang_keahlian: string[];
  /** URL foto (MinIO); null bila belum ada. */
  foto: string | null;
  email: string;
  no_telp: string | null;
  urutan: number;
}
