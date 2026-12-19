import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { LABEL_TIPE_INFORMASI } from "@/lib/config/label";
import { formatTanggal, teksPolos } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Informasi } from "@/types/informasi";

import { InformasiThumbnail } from "./informasi-thumbnail";

/**
 * Satu baris informasi ala papan pengumuman: tanggal dan tipe di kolom kiri,
 * judul dan ringkasan di tengah, gambar kecil di kanan bila ada.
 */
export function InformasiCard({ informasi }: { informasi: Informasi }) {
  return (
    <article
      className={cn(
        "group relative grid gap-x-8 gap-y-3 py-6 md:grid-cols-[9rem_1fr]",
        informasi.thumbnail && "md:grid-cols-[9rem_1fr_11rem]",
      )}
    >
      <div className="flex items-center gap-3 text-sm text-muted-foreground md:flex-col md:items-start md:gap-2">
        <time dateTime={informasi.tanggal_publish}>{formatTanggal(informasi.tanggal_publish)}</time>
        <Badge variant={informasi.tipe === "pengumuman" ? "highlight" : "secondary"}>
          {LABEL_TIPE_INFORMASI[informasi.tipe]}
        </Badge>
      </div>
      <div className="min-w-0">
        <h3 className="font-heading text-lg leading-snug font-bold text-balance group-hover:text-primary">
          <Link
            href={`/informasi/${informasi.slug}`}
            className="rounded-sm outline-none after:absolute after:inset-0 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {informasi.judul}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 max-w-2xl text-muted-foreground">
          {teksPolos(informasi.konten, 180)}
        </p>
      </div>
      {informasi.thumbnail && (
        <InformasiThumbnail
          informasi={informasi}
          className="row-start-1 rounded-lg md:row-start-auto"
        />
      )}
    </article>
  );
}
