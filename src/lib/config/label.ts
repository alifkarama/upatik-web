import type { KategoriDownload } from "@/types/download";
import type { TipeInformasi } from "@/types/informasi";
import type { KategoriJabatan } from "@/types/pegawai";
import type { KategoriSistem } from "@/types/sistem";

// Label tampilan untuk nilai enum. Satu sumber untuk halaman publik dan admin.

export const LABEL_KATEGORI_SISTEM: Record<KategoriSistem, string> = {
  akademik: "Akademik",
  jaringan: "Jaringan",
  email: "Email",
  infrastruktur: "Infrastruktur",
  software_lisensi: "Software Berlisensi",
  lainnya: "Lainnya",
};

export const LABEL_KATEGORI_DOWNLOAD: Record<KategoriDownload, string> = {
  formulir: "Formulir",
  panduan: "Panduan",
  template: "Template",
  kebijakan: "Kebijakan",
};

export const LABEL_TIPE_INFORMASI: Record<TipeInformasi, string> = {
  berita: "Berita",
  pengumuman: "Pengumuman",
};

export const LABEL_KATEGORI_JABATAN: Record<KategoriJabatan, string> = {
  kepala_unit: "Kepala Unit",
  koordinator: "Koordinator",
  staf: "Staf",
};
