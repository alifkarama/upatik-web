import Image from "next/image";
import { Megaphone, Newspaper } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Informasi } from "@/types/informasi";

/** Thumbnail informasi, atau placeholder bergradasi bila belum ada gambar. */
export function InformasiThumbnail({
  informasi,
  className,
}: {
  informasi: Pick<Informasi, "judul" | "thumbnail" | "tipe">;
  className?: string;
}) {
  const Icon = informasi.tipe === "pengumuman" ? Megaphone : Newspaper;
  return (
    <div
      className={cn(
        "relative aspect-video overflow-hidden bg-gradient-to-br from-primary via-brand to-highlight",
        className,
      )}
    >
      {informasi.thumbnail ? (
        <Image
          src={informasi.thumbnail}
          alt=""
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          unoptimized
        />
      ) : (
        <div className="grid h-full place-items-center text-primary-foreground/80">
          <Icon className="size-10" aria-hidden />
        </div>
      )}
    </div>
  );
}
