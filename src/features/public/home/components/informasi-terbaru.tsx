import { InformasiList } from "@/features/public/informasi/components/informasi-list";
import type { Informasi } from "@/types/informasi";

import { SectionHeading } from "./section-heading";

export function InformasiTerbaru({ items }: { items: Informasi[] }) {
  return (
    <section aria-labelledby="informasi-terbaru" className="container-page section-y">
      <SectionHeading
        id="informasi-terbaru"
        eyebrow="Kabar terbaru"
        title="Informasi Terbaru"
        description="Berita dan pengumuman dari UPA TIK."
        href="/informasi"
        hrefLabel="Semua informasi"
        className="mb-10"
      />
      <InformasiList items={items} />
    </section>
  );
}
