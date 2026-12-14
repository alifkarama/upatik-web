import type { Metadata } from "next";

import { SistemManager } from "@/features/admin/sistem/components/sistem-manager";
import { getPegawaiList } from "@/services/pegawai";
import { getSistemList } from "@/services/sistem";

export const metadata: Metadata = { title: "Sistem" };

export default async function AdminSistemPage() {
  const [sistem, pegawai] = await Promise.all([getSistemList(), getPegawaiList()]);
  return <SistemManager initial={sistem} pegawai={pegawai} />;
}
