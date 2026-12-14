// Kontrak data entity Download (rancangan bagian 8).

export type KategoriDownload = "formulir" | "panduan" | "template" | "kebijakan";

export interface Download {
  id: number;
  judul: string;
  kategori: KategoriDownload;
  /** URL file (MinIO). */
  file_url: string;
  /** Ukuran file dalam byte. */
  file_size: number;
  /** Tanggal ISO (YYYY-MM-DD). */
  updated_at: string;
}
