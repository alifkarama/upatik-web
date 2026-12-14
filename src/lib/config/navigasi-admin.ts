import {
  AppWindow,
  FileText,
  HelpCircle,
  LayoutDashboard,
  Newspaper,
  Settings,
  UserCog,
  Users,
  Wrench,
  BookOpenText,
  type LucideIcon,
} from "lucide-react";

// Navigasi panel admin (sitemap bagian 6).
export const NAV_ADMIN: { label: string; href: string; icon: LucideIcon }[] = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Konten Profil", href: "/admin/konten", icon: BookOpenText },
  { label: "Pegawai", href: "/admin/pegawai", icon: Users },
  { label: "Sistem", href: "/admin/sistem", icon: AppWindow },
  { label: "Layanan", href: "/admin/layanan", icon: Wrench },
  { label: "Informasi", href: "/admin/informasi", icon: Newspaper },
  { label: "Download", href: "/admin/download", icon: FileText },
  { label: "FAQ", href: "/admin/faq", icon: HelpCircle },
  { label: "Pengguna", href: "/admin/pengguna", icon: UserCog },
  { label: "Pengaturan", href: "/admin/pengaturan", icon: Settings },
];
