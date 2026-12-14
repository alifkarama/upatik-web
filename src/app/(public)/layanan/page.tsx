import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { LayananList } from "@/features/public/layanan/components/layanan-list";
import { getLayananList } from "@/services/layanan";

export const metadata: Metadata = {
  title: "Layanan",
  description: "Layanan teknologi informasi dan komunikasi yang diselenggarakan UPA TIK.",
};

export default async function LayananPage() {
  const layanan = await getLayananList();
  return (
    <>
      <PageHeader
        title="Layanan"
        description="Layanan teknologi informasi dan komunikasi yang diselenggarakan UPA TIK untuk sivitas akademika."
        breadcrumb={[{ label: "Layanan" }]}
      />
      <div className="container-page section-y">
        <LayananList items={layanan} />
      </div>
    </>
  );
}
