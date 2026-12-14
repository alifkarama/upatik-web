import {
  Activity,
  AppWindow,
  BookOpenCheck,
  FileSignature,
  GraduationCap,
  IdCard,
  KeyRound,
  LayoutGrid,
  Mail,
  MessageSquareWarning,
  MonitorPlay,
  Server,
  Wallet,
  Wifi,
  type LucideIcon,
} from "lucide-react";

import type { KategoriSistem } from "@/types/sistem";

/** Ikon pengganti logo sistem, per kategori. */
export const IKON_KATEGORI_SISTEM: Record<KategoriSistem, LucideIcon> = {
  akademik: GraduationCap,
  jaringan: Wifi,
  email: Mail,
  infrastruktur: Server,
  software_lisensi: KeyRound,
  lainnya: AppWindow,
};

/**
 * Ikon khusus untuk sistem yang sudah dikenal (berdasarkan slug), agar kartu mudah dibedakan
 * selama logo resmi belum diunggah. Sistem lain memakai ikon kategori.
 */
export const IKON_SISTEM_KHUSUS: Partial<Record<string, LucideIcon>> = {
  sion: IdCard,
  "e-learning": MonitorPlay,
  sipol: MessageSquareWarning,
  sirangga: Wallet,
  sintara: BookOpenCheck,
  "e-office": FileSignature,
  "monitoring-perkuliahan": Activity,
  "portal-aplikasi-pnb": LayoutGrid,
};
