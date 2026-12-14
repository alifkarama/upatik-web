import Link from "next/link";
import { CalendarClock, ExternalLink, Mail } from "lucide-react";

import { AvatarPegawai } from "@/components/common/avatar-pegawai";
import { StatusKelolaBadge } from "@/components/common/status-kelola-badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LABEL_KATEGORI_SISTEM } from "@/lib/config/label";
import { STATUS_KELOLA } from "@/lib/config/status-kelola";
import { formatTanggal } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Pegawai } from "@/types/pegawai";
import type { Sistem } from "@/types/sistem";

import { SistemLogo } from "./sistem-logo";

export function SistemDetail({ sistem, pic }: { sistem: Sistem; pic: Pegawai | null }) {
  const status = STATUS_KELOLA[sistem.status_kelola];
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_20rem]">
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <SistemLogo sistem={sistem} className="size-16" />
          <div>
            <p className="text-sm text-muted-foreground">
              {LABEL_KATEGORI_SISTEM[sistem.kategori]}
            </p>
            <StatusKelolaBadge status={sistem.status_kelola} className="mt-1" />
          </div>
        </div>
        <p className="max-w-prose text-lg leading-relaxed">{sistem.deskripsi}</p>

        <div
          className={cn(
            "rounded-xl border p-4",
            sistem.status_kelola === "dikelola_upatik" && "border-success/30 bg-success-soft",
            sistem.status_kelola === "dikelola_bersama" && "border-info/30 bg-info-soft",
            sistem.status_kelola === "bukan_tanggung_jawab_upatik" &&
              "border-warning/30 bg-warning-soft",
          )}
        >
          <p className="font-semibold">Status kelola: {status.label}</p>
          <p className="mt-1 text-sm">{status.deskripsi}</p>
        </div>

        {sistem.url_akses ? (
          <a
            href={sistem.url_akses}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ size: "xl" })}
          >
            Buka {sistem.nama} <ExternalLink data-icon="inline-end" aria-hidden />
            <span className="sr-only">(membuka tab baru)</span>
          </a>
        ) : (
          <p className="text-sm text-muted-foreground">
            Sistem ini tidak memiliki tautan akses publik.
          </p>
        )}

        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarClock className="size-4" aria-hidden /> Data diperbarui{" "}
          {formatTanggal(sistem.updated_at)}
        </p>
      </div>

      <aside>
        <Card>
          <CardHeader>
            <CardTitle>Penanggung jawab (PIC)</CardTitle>
          </CardHeader>
          <CardContent>
            {pic ? (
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
            ) : (
              <p className="text-sm text-muted-foreground">
                {sistem.status_kelola === "bukan_tanggung_jawab_upatik"
                  ? "Sistem ini dikelola unit lain. Hubungi unit pemilik sistem."
                  : "PIC belum ditentukan."}
              </p>
            )}
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
