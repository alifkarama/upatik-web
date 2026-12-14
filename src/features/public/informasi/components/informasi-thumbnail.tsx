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
        "relative aspect-video overflow-hidden bg-gradient-to-br from-primary to-primary/70",
        className,
      )}
    >
      {informasi.thumbnail ? (
        <Image src={informasi.thumbnail} alt="" fill className="object-cover" unoptimized />
      ) : (
        <div className="grid h-full place-items-center text-primary-foreground/70">
          <Icon className="size-10" aria-hidden />
        </div>
      )}
    </div>
  );
}
