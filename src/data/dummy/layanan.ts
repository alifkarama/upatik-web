import type { Layanan } from "@/types/layanan";

// DUMMY DATA.
export const layananDummy: Layanan[] = [
  {
    id: 1,
    slug: "pengelolaan-sistem-informasi",
    nama: "Pengelolaan Sistem Informasi",
    deskripsi:
      "Pengembangan, pemeliharaan, dan integrasi sistem informasi kampus seperti SIAKAD dan E-Learning.",
  },
  {
    id: 2,
    slug: "jaringan-dan-internet",
    nama: "Jaringan dan Internet",
    deskripsi:
      "Penyediaan dan pemeliharaan jaringan kabel dan WiFi kampus, termasuk akses internet dan VPN.",
  },
  {
    id: 3,
    slug: "akun-dan-email",
    nama: "Akun dan Email Kampus",
    deskripsi:
      "Pengelolaan akun email kampus dan akun terpadu sivitas. Permohonan dilakukan lewat helpdesk resmi.",
  },
  {
    id: 4,
    slug: "data-center-dan-hosting",
    nama: "Data Center dan Hosting",
    deskripsi:
      "Penyediaan server, virtual machine, dan hosting untuk sistem milik unit dan jurusan.",
  },
  {
    id: 5,
    slug: "lisensi-perangkat-lunak",
    nama: "Lisensi Perangkat Lunak",
    deskripsi:
      "Pengadaan dan distribusi lisensi perangkat lunak untuk kebutuhan akademik dan administrasi.",
  },
  {
    id: 6,
    slug: "keamanan-informasi",
    nama: "Keamanan Informasi",
    deskripsi:
      "Penyusunan kebijakan keamanan informasi, pemantauan insiden, dan edukasi keamanan bagi sivitas.",
  },
];
