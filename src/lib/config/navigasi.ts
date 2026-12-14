export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; deskripsi?: string }[];
}

// Navigasi utama situs publik (sitemap bagian 5).
export const NAV_PUBLIK: NavItem[] = [
  { label: "Beranda", href: "/" },
  {
    label: "Profil",
    href: "/profil/visi-misi",
    children: [
      { label: "Visi dan Misi", href: "/profil/visi-misi" },
      { label: "Tugas Pokok dan Fungsi", href: "/profil/tupoksi" },
      { label: "Struktur Organisasi", href: "/profil/struktur-organisasi" },
      { label: "Direktori Pegawai", href: "/profil/pegawai" },
      { label: "Maklumat Pelayanan", href: "/profil/maklumat-pelayanan" },
    ],
  },
  { label: "Layanan", href: "/layanan" },
  { label: "Sistem", href: "/sistem" },
  { label: "Informasi", href: "/informasi" },
  { label: "Download", href: "/download" },
  { label: "FAQ", href: "/faq" },
  { label: "Kontak", href: "/kontak" },
];

/** Benar bila pathname berada di bawah href (Beranda hanya cocok persis). */
export function isAktif(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  const root = href.split("/").slice(0, 2).join("/");
  return pathname === href || pathname.startsWith(`${root}/`) || pathname === root;
}
