import type { SiteSetting } from "@/types/site-setting";

// Sumber: footer situs lama (upatik.pnb.ac.id). Ubah dari /admin/pengaturan.
// BELUM DIKETAHUI (tidak ada di situs lama): jam_kerja, whatsapp, instagram_url, media_sosial_lain.
// maps_embed: situs lama hanya punya tautan pendek maps.app.goo.gl/LS5GUHB5e4KmbxSb7 yang tidak bisa
// di-embed, jadi dipakai embed pencarian "Politeknik Negeri Bali".
export const siteSettingDummy: SiteSetting = {
  nama_situs: "UPA TIK Politeknik Negeri Bali",
  alamat:
    "Kampus Politeknik Negeri Bali, Bukit Jimbaran, Kuta Selatan, Badung - Bali 80361, PO BOX 1064 Tuban",
  jam_kerja: "",
  whatsapp: "",
  email: "puskom@pnb.ac.id",
  telepon: "(0361) 701981",
  maps_embed: "https://www.google.com/maps?q=Politeknik+Negeri+Bali&output=embed",
  instagram_url: "",
  media_sosial_lain: [],
};
