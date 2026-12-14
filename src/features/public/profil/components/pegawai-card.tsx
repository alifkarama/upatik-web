import Link from "next/link";

import { AvatarPegawai } from "@/components/common/avatar-pegawai";
import { cn } from "@/lib/utils";
import type { Pegawai } from "@/types/pegawai";

export function PegawaiCard({ pegawai, className }: { pegawai: Pegawai; className?: string }) {
  return (
    <article
      className={cn(
        "group relative flex card-hover items-center gap-4 rounded-2xl border bg-card p-4 focus-within:ring-3 focus-within:ring-ring/50",
        className,
      )}
    >
      <AvatarPegawai nama={pegawai.nama} foto={pegawai.foto} />
      <div className="min-w-0">
        <h3 className="leading-snug font-semibold group-hover:text-primary">
          <Link
            href={`/profil/pegawai/${pegawai.slug}`}
            className="outline-none after:absolute after:inset-0"
          >
            {pegawai.nama}
          </Link>
        </h3>
        <p className="mt-0.5 text-sm text-muted-foreground">{pegawai.jabatan}</p>
      </div>
    </article>
  );
}
