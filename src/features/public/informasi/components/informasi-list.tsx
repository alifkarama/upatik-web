import { EmptyState } from "@/components/common/empty-state";
import type { Informasi } from "@/types/informasi";

import { InformasiCard } from "./informasi-card";

export function InformasiList({ items }: { items: Informasi[] }) {
  if (items.length === 0) {
    return <EmptyState title="Belum ada informasi" description="Coba kata kunci atau tipe lain." />;
  }
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <li key={i.id}>
          <InformasiCard informasi={i} />
        </li>
      ))}
    </ul>
  );
}
