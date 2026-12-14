import type { Metadata } from "next";

import { DashboardRingkasan } from "@/features/admin/dashboard/components/dashboard-ringkasan";
import { getDownloadList } from "@/services/download";
import { getFaqList } from "@/services/faq";
import { getAllInformasi } from "@/services/informasi";
import { getLayananList } from "@/services/layanan";
import { getPegawaiList } from "@/services/pegawai";
import { getSistemList } from "@/services/sistem";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const [pegawai, sistem, layanan, informasi, download, faq] = await Promise.all([
    getPegawaiList(),
    getSistemList(),
    getLayananList(),
    getAllInformasi(),
    getDownloadList(),
    getFaqList(),
  ]);
  return (
    <DashboardRingkasan
      pegawai={pegawai}
      sistem={sistem}
      layanan={layanan}
      informasi={informasi}
      download={download}
      faq={faq}
    />
  );
}
