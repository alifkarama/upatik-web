import { CircleCheck, CircleAlert, Handshake, type LucideIcon } from "lucide-react";

import type { StatusKelola } from "@/types/sistem";

/**
 * Tampilan status kelola sistem. Aturan rancangan: status kelola wajib tampil jelas,
 * jadi setiap status punya label teks, ikon, dan warna sendiri (tidak hanya warna).
 */
export const STATUS_KELOLA: Record<
  StatusKelola,
  { label: string; deskripsi: string; badge: "success" | "warning" | "info"; icon: LucideIcon }
> = {
  dikelola_upatik: {
    label: "Dikelola UPA TIK",
    deskripsi: "UPA TIK bertanggung jawab atas sistem ini.",
    badge: "success",
    icon: CircleCheck,
  },
  dikelola_bersama: {
    label: "Dikelola bersama",
    deskripsi: "Dikelola UPA TIK bersama unit lain atau vendor.",
    badge: "info",
    icon: Handshake,
  },
  bukan_tanggung_jawab_upatik: {
    label: "Bukan tanggung jawab UPA TIK",
    deskripsi: "Hubungi unit pemilik sistem untuk kendala.",
    badge: "warning",
    icon: CircleAlert,
  },
};
