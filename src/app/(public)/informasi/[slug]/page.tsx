import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { RichText } from "@/components/common/rich-text";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { InformasiList } from "@/features/public/informasi/components/informasi-list";
import { InformasiThumbnail } from "@/features/public/informasi/components/informasi-thumbnail";
import { LABEL_TIPE_INFORMASI } from "@/lib/config/label";
import { formatTanggal, teksPolos } from "@/lib/format";
import { getAllInformasi, getInformasiBySlug, getInformasiTerbaru } from "@/services/informasi";

export async function generateStaticParams() {
  const semua = await getAllInformasi();
  return semua.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/informasi/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const info = await getInformasiBySlug(slug);
  if (!info) return { title: "Informasi tidak ditemukan" };
  const description = teksPolos(info.konten, 160);
  return {
    title: info.judul,
    description,
    openGraph: {
      title: info.judul,
      description,
      type: "article",
      publishedTime: info.tanggal_publish,
    },
  };
}

export default async function InformasiDetailPage({ params }: PageProps<"/informasi/[slug]">) {
  const { slug } = await params;
  const info = await getInformasiBySlug(slug);
  if (!info) notFound();
  const lainnya = (await getInformasiTerbaru(4)).filter((i) => i.id !== info.id).slice(0, 3);
  return (
    <>
      <PageHeader
        title={info.judul}
        breadcrumb={[{ label: "Informasi", href: "/informasi" }, { label: info.judul }]}
      >
        <div className="mt-4 flex items-center gap-3 text-sm text-muted-foreground">
          <Badge variant={info.tipe === "pengumuman" ? "highlight" : "secondary"}>
            {LABEL_TIPE_INFORMASI[info.tipe]}
          </Badge>
          <time dateTime={info.tanggal_publish}>{formatTanggal(info.tanggal_publish)}</time>
        </div>
      </PageHeader>
      <article className="container-page section-y">
        <div className="mx-auto max-w-3xl">
          {info.thumbnail && <InformasiThumbnail informasi={info} className="mb-8 rounded-xl" />}
          <RichText html={info.konten} className="max-w-none" />
          <Link
            href="/informasi"
            className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <ArrowLeft className="size-4" aria-hidden /> Kembali ke daftar informasi
          </Link>
        </div>
      </article>
      {lainnya.length > 0 && (
        <section aria-labelledby="informasi-lainnya" className="bg-muted">
          <div className="container-page section-y">
            <h2 id="informasi-lainnya" className="text-h3">
              Informasi lainnya
            </h2>
            <div className="mt-8">
              <InformasiList items={lainnya} />
            </div>
          </div>
        </section>
      )}
    </>
  );
}
