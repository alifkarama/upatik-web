import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { RichText } from "@/components/common/rich-text";
import { ProfilShell } from "@/features/public/profil/components/profil-nav";
import { getKonten } from "@/services/konten";

export const metadata: Metadata = {
  title: "Maklumat Pelayanan",
  description: "Komitmen pelayanan UPA TIK kepada sivitas akademika.",
};

export default async function Page() {
  const html = await getKonten("maklumat_pelayanan");
  return (
    <>
      <PageHeader
        title="Maklumat Pelayanan"
        description="Komitmen pelayanan UPA TIK kepada sivitas akademika."
        breadcrumb={[{ label: "Profil" }, { label: "Maklumat Pelayanan" }]}
      />
      <ProfilShell aktif="/profil/maklumat-pelayanan">
        <RichText html={html} />
      </ProfilShell>
    </>
  );
}
