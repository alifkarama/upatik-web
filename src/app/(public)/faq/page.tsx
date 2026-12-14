import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { FaqList } from "@/features/public/faq/components/faq-list";
import { getFaqList } from "@/services/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Pertanyaan yang sering diajukan seputar layanan TIK kampus.",
};

export default async function FaqPage() {
  const faq = await getFaqList();
  return (
    <>
      <PageHeader
        title="Pertanyaan yang Sering Diajukan"
        description="Jawaban singkat seputar akun, jaringan, perangkat lunak, dan layanan UPA TIK."
        breadcrumb={[{ label: "FAQ" }]}
      />
      <div className="container-page section-y">
        <div className="mx-auto max-w-3xl">
          <FaqList items={faq} />
        </div>
      </div>
    </>
  );
}
