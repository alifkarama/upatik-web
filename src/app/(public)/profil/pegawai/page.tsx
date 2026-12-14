import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { PegawaiList } from "@/features/public/profil/components/pegawai-list";
import { ProfilShell } from "@/features/public/profil/components/profil-nav";
import { getPegawaiList } from "@/services/pegawai";

export const metadata: Metadata = {
  title: "Direktori Pegawai",
  description: "Daftar pegawai UPA TIK beserta jabatan dan bidang keahlian.",
};

export default async function PegawaiPage() {
  const pegawai = await getPegawaiList();
  return (
    <>
      <PageHeader
        title="Direktori Pegawai"
        description="Kenali tim UPA TIK beserta jabatan dan bidang keahliannya."
        breadcrumb={[{ label: "Profil" }, { label: "Direktori Pegawai" }]}
      />
      <ProfilShell aktif="/profil/pegawai">
        <PegawaiList items={pegawai} />
      </ProfilShell>
    </>
  );
}
