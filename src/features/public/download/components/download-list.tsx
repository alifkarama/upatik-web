import { Download as DownloadIcon, FileText, SearchX } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { LABEL_KATEGORI_DOWNLOAD } from "@/lib/config/label";
import { formatTanggal, formatUkuranFile } from "@/lib/format";
import type { Download } from "@/types/download";

export function DownloadList({ items }: { items: Download[] }) {
  if (items.length === 0) {
    return (
      <EmptyState
        icon={SearchX}
        title="Dokumen tidak ditemukan"
        description="Coba kata kunci lain atau pilih kategori Semua."
      />
    );
  }
  return (
    <ul className="divide-y rounded-xl border bg-card">
      {items.map((d) => (
        <li
          key={d.id}
          className="flex flex-col gap-3 row-hover p-4 sm:flex-row sm:items-center sm:gap-4 sm:px-6"
        >
          <div className="flex min-w-0 flex-1 items-start gap-3">
            <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary text-secondary-foreground">
              <FileText className="size-5" aria-hidden />
            </div>
            <div className="min-w-0">
              <p className="font-medium">{d.judul}</p>
              <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                <Badge variant="outline">{LABEL_KATEGORI_DOWNLOAD[d.kategori]}</Badge>
                <span>{formatUkuranFile(d.file_size)}</span>
                <span aria-hidden>·</span>
                <span>Diperbarui {formatTanggal(d.updated_at)}</span>
              </p>
            </div>
          </div>
          <a
            href={d.file_url}
            target="_blank"
            rel="noopener noreferrer"
            download
            className={buttonVariants({
              variant: "outline",
              className: "self-start sm:self-center",
            })}
          >
            <DownloadIcon data-icon="inline-start" aria-hidden /> Unduh
            <span className="sr-only">{d.judul}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
