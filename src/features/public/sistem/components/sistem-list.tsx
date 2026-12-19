import { SearchX } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import type { Sistem } from "@/types/sistem";

import { SistemCard } from "./sistem-card";

export function SistemList({ items }: { items: Sistem[] }) {
  if (items.length === 0) {
    return (
      <EmptyState
        icon={SearchX}
        title="Sistem tidak ditemukan"
        description="Coba kata kunci lain atau pilih kategori Semua."
      />
    );
  }
  return (
    <ul className="divide-y overflow-hidden rounded-xl border bg-card">
      {items.map((s) => (
        <li key={s.id}>
          <SistemCard sistem={s} />
        </li>
      ))}
    </ul>
  );
}
