import Link from "next/link";

import { StatusKelolaBadge } from "@/components/common/status-kelola-badge";
import { Badge } from "@/components/ui/badge";
import { LABEL_KATEGORI_SISTEM } from "@/lib/config/label";
import type { Sistem } from "@/types/sistem";

import { SistemLogo } from "./sistem-logo";

export function SistemCard({ sistem }: { sistem: Sistem }) {
  return (
    <article className="group relative flex h-full card-hover flex-col rounded-2xl border bg-card p-6 focus-within:ring-3 focus-within:ring-ring/50">
      <div className="flex items-start gap-3">
        <SistemLogo sistem={sistem} />
        <div className="min-w-0">
          <h3 className="font-bold group-hover:text-primary">
            <Link
              href={`/sistem/${sistem.slug}`}
              className="outline-none after:absolute after:inset-0"
            >
              {sistem.nama}
            </Link>
          </h3>
          <Badge variant="outline" className="mt-1.5">
            {LABEL_KATEGORI_SISTEM[sistem.kategori]}
          </Badge>
        </div>
      </div>
      <p className="mt-3 line-clamp-3 flex-1 text-sm text-muted-foreground">{sistem.deskripsi}</p>
      <StatusKelolaBadge status={sistem.status_kelola} className="mt-4" />
    </article>
  );
}
