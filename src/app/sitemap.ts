import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/config/site";
import { getInformasiList } from "@/services/informasi";
import { getPegawaiList } from "@/services/pegawai";
import { getSistemList } from "@/services/sistem";

const STATIS = [
  "/",
  "/profil",
  "/layanan",
  "/sistem",
  "/informasi",
  "/download",
  "/faq",
  "/kontak",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pegawai, sistem, informasi] = await Promise.all([
    getPegawaiList(),
    getSistemList(),
    getInformasiList({ per_page: 50 }).then((r) => r.data),
  ]);
  return [
    ...STATIS.map((p) => ({ url: `${SITE_URL}${p}` })),
    ...pegawai.map((p) => ({ url: `${SITE_URL}/profil/pegawai/${p.slug}` })),
    ...sistem.map((s) => ({ url: `${SITE_URL}/sistem/${s.slug}`, lastModified: s.updated_at })),
    ...informasi.map((i) => ({
      url: `${SITE_URL}/informasi/${i.slug}`,
      lastModified: i.tanggal_publish,
    })),
  ];
}
