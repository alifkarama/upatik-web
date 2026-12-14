import { Code2, Network, Smartphone, Wrench, type LucideIcon } from "lucide-react";

/** Ikon per layanan (berdasarkan slug); layanan lain memakai IKON_LAYANAN_UMUM. */
export const IKON_LAYANAN: Partial<Record<string, LucideIcon>> = {
  "infrastruktur-dan-jaringan": Network,
  "aplikasi-website": Code2,
  "aplikasi-mobile": Smartphone,
};

export const IKON_LAYANAN_UMUM: LucideIcon = Wrench;
