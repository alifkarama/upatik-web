import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { KontakInfo } from "@/features/public/kontak/components/kontak-info";
import { getSiteSetting } from "@/services/site-setting";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Alamat, email, telepon, jam layanan, dan media sosial resmi UPA TIK.",
};

export default async function KontakPage() {
  const setting = await getSiteSetting();
  return (
    <>
      <PageHeader
        title="Kontak"
        description="Hubungi UPA TIK melalui kanal resmi berikut. Permohonan layanan diajukan melalui Permohonan Online dengan akun SION."
        breadcrumb={[{ label: "Kontak" }]}
      />
      <div className="container-page section-y">
        <KontakInfo setting={setting} />
      </div>
    </>
  );
}
