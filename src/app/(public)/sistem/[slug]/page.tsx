import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/layout/page-header";
import { SistemDetail, SistemDetailAksi } from "@/features/public/sistem/components/sistem-detail";
import { getPegawaiById } from "@/services/pegawai";
import { getSistemBySlug, getSistemList } from "@/services/sistem";

export async function generateStaticParams() {
  const sistem = await getSistemList();
  return sistem.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/sistem/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const sistem = await getSistemBySlug(slug);
  if (!sistem) return { title: "Sistem tidak ditemukan" };
  return { title: sistem.nama, description: sistem.deskripsi };
}

export default async function SistemDetailPage({ params }: PageProps<"/sistem/[slug]">) {
  const { slug } = await params;
  const sistem = await getSistemBySlug(slug);
  if (!sistem) notFound();
  const pic = await getPegawaiById(sistem.pic_id);
  return (
    <>
      <PageHeader
        title={sistem.nama}
        description={sistem.deskripsi}
        breadcrumb={[{ label: "Sistem", href: "/sistem" }, { label: sistem.nama }]}
      >
        <SistemDetailAksi sistem={sistem} />
      </PageHeader>
      <div className="container-page section-y">
        <SistemDetail sistem={sistem} pic={pic} />
      </div>
    </>
  );
}
