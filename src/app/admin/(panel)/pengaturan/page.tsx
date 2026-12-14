import type { Metadata } from "next";

import { PengaturanForm } from "@/features/admin/pengaturan/components/pengaturan-form";
import { getSiteSetting } from "@/services/site-setting";

export const metadata: Metadata = { title: "Pengaturan" };

export default async function AdminPengaturanPage() {
  return <PengaturanForm initial={await getSiteSetting()} />;
}
