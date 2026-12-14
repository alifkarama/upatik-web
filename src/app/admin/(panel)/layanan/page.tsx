import type { Metadata } from "next";

import { LayananManager } from "@/features/admin/layanan/components/layanan-manager";
import { getLayananList } from "@/services/layanan";

export const metadata: Metadata = { title: "Layanan" };

export default async function AdminLayananPage() {
  return <LayananManager initial={await getLayananList()} />;
}
