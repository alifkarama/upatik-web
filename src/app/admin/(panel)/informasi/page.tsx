import type { Metadata } from "next";

import { InformasiManager } from "@/features/admin/informasi/components/informasi-manager";
import { getAllInformasi } from "@/services/informasi";

export const metadata: Metadata = { title: "Informasi" };

export default async function AdminInformasiPage() {
  return <InformasiManager initial={await getAllInformasi()} />;
}
