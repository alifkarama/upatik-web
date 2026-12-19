import Link from "next/link";
import { CalendarClock, ExternalLink, Mail } from "lucide-react";

import { AvatarPegawai } from "@/components/common/avatar-pegawai";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LABEL_KATEGORI_SISTEM } from "@/lib/config/label";
import { STATUS_KELOLA } from "@/lib/config/status-kelola";
import { formatTanggal } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Pegawai } from "@/types/pegawai";
import type { Sistem } from "@/types/sistem";

import { SistemLogo } from "./sistem-logo";

/** Isi judul halaman detail sistem: logo, kategori, dan tombol utama "Buka ...". */
export function SistemDetailAksi({ sistem }: { sistem: Sistem }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-4">
      <SistemLogo sistem={sistem} className="size-12" />
      <span className="text-sm font-medium text-muted-foreground">
        Kategori {LABEL_KATEGORI_SISTEM[sistem.kategori]}
      </span>
      {sistem.url_akses ? (
        <a
          href={sistem.url_akses}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ size: "xl" }), "w-full sm:ml-auto sm:w-auto")}
        >
          Buka {sistem.nama} <ExternalLink data-icon="inline-end" aria-hidden />
          <span className="sr-only">(membuka tab baru)</span>
        </a>
      ) : (
        <p className="text-sm text-muted-foreground sm:ml-auto">
          Sistem ini tidak memiliki tautan akses publik.
        </p>
      )}
    </div>
  );
}

export function SistemDetail({ sistem, pic }: { sistem: Sistem; pic: Pegawai | null }) {
  const status = STATUS_KELOLA[sistem.status_kelola];
  const StatusIcon = status.icon;
  const bukanUpatik = sistem.status_kelola === "bukan_tanggung_jawab_upatik";
  return (
    <div className={cn("grid gap-8", pic && "lg:grid-cols-[1fr_20rem]")}>
      <div className="space-y-6">
        <div
          className={cn(
            "flex gap-3 rounded-xl p-5",
            sistem.status_kelola === "dikelola_upatik" &&
              "bg-success-soft text-success-soft-foreground",
            sistem.status_kelola === "dikelola_bersama" && "bg-info-soft text-info-soft-foreground",
            bukanUpatik && "bg-warning-soft text-warning-soft-foreground",
          )}
        >
          <StatusIcon className="mt-0.5 size-5 shrink-0" aria-hidden />
          <div>
            <p className="font-semibold">Status kelola: {status.label}</p>
            <p className="mt-1 text-sm">{status.deskripsi}</p>
          </div>
        </div>

        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarClock className="size-4" aria-hidden /> Data diperbarui{" "}
          {formatTanggal(sistem.updated_at)}
        </p>
      </div>

      {pic && (
        <aside>
          <Card>
            <CardHeader>
              <CardTitle>Penanggung jawab (PIC)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <AvatarPegawai nama={pic.nama} foto={pic.foto} className="size-12 text-sm" />
                <div className="min-w-0">
                  <Link
                    href={`/profil/pegawai/${pic.slug}`}
                    className="font-medium hover:underline"
                  >
                    {pic.nama}
                  </Link>
                  <p className="text-sm text-muted-foreground">{pic.jabatan}</p>
                  {pic.email && (
                    <a
                      href={`mailto:${pic.email}`}
                      className="mt-1 inline-flex items-center gap-1 text-sm text-primary hover:underline"
                    >
                      <Mail className="size-3.5" aria-hidden /> {pic.email}
                    </a>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </aside>
      )}
    </div>
  );
}
