import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { LABEL_TIPE_INFORMASI } from "@/lib/config/label";
import { formatTanggal, teksPolos } from "@/lib/format";
import type { Informasi } from "@/types/informasi";

import { InformasiThumbnail } from "./informasi-thumbnail";

export function InformasiCard({ informasi }: { informasi: Informasi }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border bg-card transition-colors focus-within:ring-3 focus-within:ring-ring/50 hover:border-primary/50 hover:bg-accent/40">
      <InformasiThumbnail informasi={informasi} />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Badge variant={informasi.tipe === "pengumuman" ? "highlight" : "secondary"}>
            {LABEL_TIPE_INFORMASI[informasi.tipe]}
          </Badge>
          <time dateTime={informasi.tanggal_publish} className="font-mono">
            {formatTanggal(informasi.tanggal_publish)}
          </time>
        </div>
        <h3 className="mt-3 leading-snug font-semibold group-hover:text-primary">
          <Link
            href={`/informasi/${informasi.slug}`}
            className="outline-none after:absolute after:inset-0"
          >
            {informasi.judul}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
          {teksPolos(informasi.konten, 140)}
        </p>
      </div>
    </article>
  );
}
