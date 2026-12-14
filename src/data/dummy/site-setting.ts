import type { SiteSetting } from "@/types/site-setting";

// DUMMY DATA: kontak contoh. Ganti dari /admin/pengaturan.
export const siteSettingDummy: SiteSetting = {
  nama_situs: "UPA TIK Politeknik Negeri Bali",
  alamat: "Gedung UPA TIK, Kampus Bukit Jimbaran, Kuta Selatan, Badung, Bali 80364",
  jam_kerja: "Senin–Jumat, 08.00–16.00 WITA",
  whatsapp: "6281234567890",
  email: "upatik@contoh.ac.id",
  telepon: "(0361) 000000",
  maps_embed: "https://www.google.com/maps?q=Politeknik+Negeri+Bali&output=embed",
  instagram_url: "https://instagram.com/",
  media_sosial_lain: [
    { nama: "YouTube", url: "https://youtube.com/" },
    { nama: "Facebook", url: "https://facebook.com/" },
  ],
};
