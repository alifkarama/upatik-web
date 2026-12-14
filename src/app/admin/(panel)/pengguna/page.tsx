import type { Metadata } from "next";

import { PenggunaManager } from "@/features/admin/pengguna/components/pengguna-manager";
import { getUserList } from "@/services/user";

export const metadata: Metadata = { title: "Pengguna" };

export default async function AdminPenggunaPage() {
  return <PenggunaManager initial={await getUserList()} />;
}
