import Image from "next/image";

import { IKON_KATEGORI_SISTEM, IKON_SISTEM_KHUSUS } from "@/lib/config/ikon-sistem";
import { cn } from "@/lib/utils";
import type { Sistem } from "@/types/sistem";

export function SistemLogo({
  sistem,
  className,
}: {
  sistem: Pick<Sistem, "nama" | "logo" | "kategori"> & { slug?: string };
  className?: string;
}) {
  const Icon =
    (sistem.slug && IKON_SISTEM_KHUSUS[sistem.slug]) || IKON_KATEGORI_SISTEM[sistem.kategori];
  return (
    <div
      className={cn(
        "relative grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-secondary text-secondary-foreground",
        className,
      )}
    >
      {sistem.logo ? (
        <Image
          src={sistem.logo}
          alt={`Logo ${sistem.nama}`}
          fill
          className="object-contain p-1.5"
          unoptimized
        />
      ) : (
        <Icon className="size-5" aria-hidden />
      )}
    </div>
  );
}
