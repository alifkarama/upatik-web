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
  if (informasi.thumbnail) {
    return (
      <div className={cn("relative aspect-video overflow-hidden bg-muted", className)}>
        <Image
          src={informasi.thumbnail}
          alt=""
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          unoptimized
        />
      </div>
    );
  }
  // Tanpa gambar: pita pendek berwarna per tipe agar judul tetap di atas dan tipe mudah dibedakan.
  return (
    <div
      aria-hidden
      className={cn(
        "relative h-20 overflow-hidden",
        informasi.tipe === "pengumuman"
          ? "bg-ink text-highlight"
          : "bg-gradient-to-br from-primary to-brand text-primary-foreground",
        className,
      )}
    >
      <Icon className="absolute top-1/2 left-6 size-7 -translate-y-1/2" />
      <Icon className="absolute -right-4 -bottom-6 size-28 opacity-15 transition-transform duration-500 group-hover:-rotate-6" />
    </div>
  );
}
