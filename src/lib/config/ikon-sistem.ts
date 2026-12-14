import {
  AppWindow,
  GraduationCap,
  KeyRound,
  Mail,
  Server,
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
