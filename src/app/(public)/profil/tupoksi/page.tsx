import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { RichText } from "@/components/common/rich-text";
import { ProfilShell } from "@/features/public/profil/components/profil-nav";
import { getKonten } from "@/services/konten";

export const metadata: Metadata = {
  title: "Tugas Pokok dan Fungsi",
  description: "Tugas pokok dan fungsi UPA TIK Politeknik Negeri Bali.",
};

export default async function Page() {
  const html = await getKonten("tupoksi");
  return (
    <>
      <PageHeader
        title="Tugas Pokok dan Fungsi"
        description="Tugas pokok dan fungsi UPA TIK Politeknik Negeri Bali."
        breadcrumb={[{ label: "Profil" }, { label: "Tugas Pokok dan Fungsi" }]}
      />
      <ProfilShell aktif="/profil/tupoksi">
        <RichText html={html} />
      </ProfilShell>
    </>
  );
}
