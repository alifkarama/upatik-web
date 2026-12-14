import type { Metadata } from "next";

import { RichText } from "@/components/common/rich-text";
import { PageHeader } from "@/components/layout/page-header";
import { PegawaiDirectory } from "@/features/public/profil/components/pegawai-directory";
import { ProfilKartuTeks, ProfilSection } from "@/features/public/profil/components/profil-section";
import { ProfilSectionNav } from "@/features/public/profil/components/profil-section-nav";
import { StrukturChart } from "@/features/public/profil/components/struktur-chart";
import { PROFIL_SECTIONS } from "@/features/public/profil/sections";
import { getKonten } from "@/services/konten";
import { getPegawaiList } from "@/services/pegawai";
import { getSistemList } from "@/services/sistem";

export const metadata: Metadata = {
  title: "Profil",
  description:
    "Profil UPA TIK Politeknik Negeri Bali: visi dan misi, tugas pokok dan fungsi, struktur organisasi, tim, dan maklumat pelayanan.",
};

export default async function ProfilPage() {
  const [visiMisi, tupoksi, maklumat, pegawai, sistem] = await Promise.all([
    getKonten("visi_misi"),
    getKonten("tupoksi"),
    getKonten("maklumat_pelayanan"),
    getPegawaiList(),
    getSistemList(),
  ]);
  return (
    <>
      <PageHeader
        title="Profil UPA TIK"
        description="Mengenal Unit Penunjang Akademik Teknologi Informasi dan Komunikasi Politeknik Negeri Bali."
        breadcrumb={[{ label: "Profil" }]}
      />
      <ProfilSectionNav sections={PROFIL_SECTIONS} />

      <ProfilSection id="visi-misi" eyebrow="Tentang kami" title="Visi dan Misi">
        <ProfilKartuTeks>
          <RichText html={visiMisi} className="max-w-none" />
        </ProfilKartuTeks>
      </ProfilSection>
      <ProfilSection id="tupoksi" eyebrow="Peran" title="Tugas Pokok dan Fungsi" muted>
        <ProfilKartuTeks>
          <RichText html={tupoksi} className="max-w-none" />
        </ProfilKartuTeks>
      </ProfilSection>
      <ProfilSection
        id="struktur-organisasi"
        eyebrow="Organisasi"
        title="Struktur Organisasi"
        description="Disusun dari data atasan langsung setiap pegawai. Pilih nama untuk melihat detail."
      >
        <StrukturChart items={pegawai} />
      </ProfilSection>
      <ProfilSection
        id="pegawai"
        eyebrow="Tim kami"
        title="Direktori Pegawai"
        description="Kenali tim UPA TIK. Pilih kartu untuk melihat jabatan, atasan, dan sistem yang ditangani."
        muted
      >
        <PegawaiDirectory items={pegawai} sistem={sistem} />
      </ProfilSection>
      <ProfilSection id="maklumat-pelayanan" eyebrow="Komitmen" title="Maklumat Pelayanan">
        <ProfilKartuTeks>
          <RichText html={maklumat} className="max-w-none" />
        </ProfilKartuTeks>
      </ProfilSection>
    </>
  );
}
