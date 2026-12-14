import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { ProfilShell } from "@/features/public/profil/components/profil-nav";
import { StrukturChart } from "@/features/public/profil/components/struktur-chart";
import { getPegawaiList } from "@/services/pegawai";

export const metadata: Metadata = {
  title: "Struktur Organisasi",
  description: "Struktur organisasi UPA TIK Politeknik Negeri Bali.",
};

export default async function StrukturOrganisasiPage() {
  const pegawai = await getPegawaiList();
  return (
    <>
      <PageHeader
        title="Struktur Organisasi"
        description="Disusun dari data atasan langsung setiap pegawai. Pilih nama untuk melihat detail."
        breadcrumb={[{ label: "Profil" }, { label: "Struktur Organisasi" }]}
      />
      <ProfilShell aktif="/profil/struktur-organisasi">
        <StrukturChart items={pegawai} />
      </ProfilShell>
    </>
  );
}
