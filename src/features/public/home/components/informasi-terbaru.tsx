import { InformasiList } from "@/features/public/informasi/components/informasi-list";
import type { Informasi } from "@/types/informasi";

import { SectionHeading } from "./section-heading";

export function InformasiTerbaru({ items }: { items: Informasi[] }) {
  return (
    <section aria-labelledby="informasi-terbaru" className="border-t bg-muted">
      <div className="container-page section-y">
        <SectionHeading
          id="informasi-terbaru"
          title="Informasi terbaru"
          description="Berita dan pengumuman dari UPA TIK."
          href="/informasi"
          hrefLabel="Semua informasi"
          className="mb-8"
        />
        <InformasiList items={items} />
      </div>
    </section>
  );
}
