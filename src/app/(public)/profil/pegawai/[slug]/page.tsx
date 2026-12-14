import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/layout/page-header";
import { PegawaiDetail } from "@/features/public/profil/components/pegawai-detail";
import { ProfilShell } from "@/features/public/profil/components/profil-nav";
import { getPegawaiById, getPegawaiBySlug, getPegawaiList } from "@/services/pegawai";
import { getSistemByPic } from "@/services/sistem";

export async function generateStaticParams() {
  const pegawai = await getPegawaiList();
  return pegawai.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/profil/pegawai/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const pegawai = await getPegawaiBySlug(slug);
  if (!pegawai) return { title: "Pegawai tidak ditemukan" };
  return {
    title: pegawai.nama,
    description: `${pegawai.jabatan}, UPA TIK Politeknik Negeri Bali.`,
  };
}

export default async function PegawaiDetailPage({ params }: PageProps<"/profil/pegawai/[slug]">) {
  const { slug } = await params;
  const pegawai = await getPegawaiBySlug(slug);
  if (!pegawai) notFound();
  const [atasan, sistemPic] = await Promise.all([
    getPegawaiById(pegawai.parent_id),
    getSistemByPic(pegawai.id),
  ]);
  return (
    <>
      <PageHeader
        title="Detail Pegawai"
        breadcrumb={[
          { label: "Profil" },
          { label: "Direktori Pegawai", href: "/profil/pegawai" },
          { label: pegawai.nama },
        ]}
      />
      <ProfilShell aktif="/profil/pegawai">
        <PegawaiDetail pegawai={pegawai} atasan={atasan} sistemPic={sistemPic} />
      </ProfilShell>
    </>
  );
}
