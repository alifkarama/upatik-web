import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { RichText } from "@/components/common/rich-text";
import { ProfilShell } from "@/features/public/profil/components/profil-nav";
import { getKonten } from "@/services/konten";

export const metadata: Metadata = {
  title: "Visi dan Misi",
  description: "Arah dan tujuan UPA TIK Politeknik Negeri Bali.",
};

export default async function Page() {
  const html = await getKonten("visi_misi");
  return (
    <>
      <PageHeader
        title="Visi dan Misi"
        description="Arah dan tujuan UPA TIK Politeknik Negeri Bali."
        breadcrumb={[{ label: "Profil" }, { label: "Visi dan Misi" }]}
      />
      <ProfilShell aktif="/profil/visi-misi">
        <RichText html={html} />
      </ProfilShell>
    </>
  );
}
