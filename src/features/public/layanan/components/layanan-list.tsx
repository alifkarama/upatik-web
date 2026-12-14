import { CheckCircle2, Info } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { PERMOHONAN_ONLINE_URL } from "@/lib/config/site";
import type { Layanan } from "@/types/layanan";

export function LayananList({ items }: { items: Layanan[] }) {
  if (items.length === 0) return <EmptyState title="Belum ada layanan" />;
  return (
    <div className="space-y-8">
      <ul className="grid gap-4 md:grid-cols-2">
        {items.map((l) => (
          <li key={l.id} id={l.slug} className="scroll-mt-24 rounded-2xl border bg-card p-6">
            <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-primary to-brand text-primary-foreground">
              <CheckCircle2 className="size-5" aria-hidden />
            </span>
            <h2 className="mt-4 text-h4">{l.nama}</h2>
            <p className="mt-2 text-muted-foreground">{l.deskripsi}</p>
          </li>
        ))}
      </ul>
      <p className="flex gap-3 rounded-2xl border border-info/30 bg-info-soft p-4 text-sm text-info-soft-foreground">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
        <span>
          Halaman ini bersifat informatif. Permohonan layanan diajukan melalui{" "}
          <a
            href={PERMOHONAN_ONLINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline underline-offset-4"
          >
            Permohonan Online
          </a>{" "}
          dengan akun SION.
        </span>
      </p>
    </div>
  );
}
