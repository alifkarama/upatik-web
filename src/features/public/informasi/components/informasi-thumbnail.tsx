import Image from "next/image";
import { Megaphone, Newspaper } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Informasi } from "@/types/informasi";

/** Thumbnail informasi, atau bidang polos berikon tipe bila belum ada gambar. */
export function InformasiThumbnail({
  informasi,
  className,
}: {
  informasi: Pick<Informasi, "judul" | "thumbnail" | "tipe">;
  className?: string;
}) {
  const Icon = informasi.tipe === "pengumuman" ? Megaphone : Newspaper;
  if (informasi.thumbnail) {
    return (
      <div className={cn("relative aspect-video overflow-hidden bg-muted", className)}>
        <Image src={informasi.thumbnail} alt="" fill className="object-cover" unoptimized />
      </div>
    );
  }
  return (
    <div
      aria-hidden
      className={cn("grid aspect-video place-items-center bg-secondary text-primary", className)}
    >
      <Icon className="size-8" />
    </div>
  );
}
