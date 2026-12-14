import Link from "next/link";

import { InformasiList } from "@/features/public/informasi/components/informasi-list";
import type { Informasi } from "@/types/informasi";

export function InformasiTerbaru({ items }: { items: Informasi[] }) {
  return (
    <section aria-labelledby="informasi-terbaru" className="container-page section-y">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-eyebrow text-muted-foreground">03 / Kabar</p>
          <h2 id="informasi-terbaru" className="mt-1 text-h2">
            Informasi Terbaru
          </h2>
          <p className="mt-2 text-muted-foreground">Berita dan pengumuman dari UPA TIK.</p>
        </div>
        <Link href="/informasi" className="text-sm font-medium text-primary hover:underline">
          Semua informasi
        </Link>
      </div>
      <InformasiList items={items} />
    </section>
  );
}
