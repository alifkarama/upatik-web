import type { Metadata } from "next";

import { PegawaiManager } from "@/features/admin/pegawai/components/pegawai-manager";
import { getPegawaiList } from "@/services/pegawai";

export const metadata: Metadata = { title: "Pegawai" };

export default async function AdminPegawaiPage() {
  return <PegawaiManager initial={await getPegawaiList()} />;
}
