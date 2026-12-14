import Image from "next/image";

import { inisial } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Foto pegawai, atau inisial nama bila foto belum ada. */
export function AvatarPegawai({
  nama,
  foto,
  className,
}: {
  nama: string;
  foto: string | null;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-full bg-secondary font-semibold text-secondary-foreground",
        className,
      )}
    >
      {foto ? (
        <Image
          src={foto}
          alt={`Foto ${nama}`}
          fill
          className="object-cover"
          sizes="160px"
          unoptimized
        />
      ) : (
        <span aria-hidden>{inisial(nama)}</span>
      )}
    </div>
  );
}
