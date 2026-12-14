// Kontrak data entity Informasi (rancangan bagian 8). Tanpa status draf/terbit.

export type TipeInformasi = "berita" | "pengumuman";

export interface Informasi {
  id: number;
  slug: string;
  judul: string;
  /** Rich text dalam bentuk HTML. */
  konten: string;
  tipe: TipeInformasi;
  /** URL thumbnail (MinIO); null bila belum ada. */
  thumbnail: string | null;
  /** Tanggal ISO (YYYY-MM-DD). */
  tanggal_publish: string;
}
