"use client";

import Link from "next/link";
import {
  AppWindow,
  FileText,
  HelpCircle,
  Newspaper,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCrudStore } from "@/lib/admin/use-crud-store";
import { useSesi } from "@/lib/admin/use-sesi";
import { LABEL_TIPE_INFORMASI } from "@/lib/config/label";
import { formatTanggal } from "@/lib/format";
import type { Download } from "@/types/download";
import type { Faq } from "@/types/faq";
import type { Informasi } from "@/types/informasi";
import type { Layanan } from "@/types/layanan";
import type { Pegawai } from "@/types/pegawai";
import type { Sistem } from "@/types/sistem";

export function DashboardRingkasan(props: {
  pegawai: Pegawai[];
  sistem: Sistem[];
  layanan: Layanan[];
  informasi: Informasi[];
  download: Download[];
  faq: Faq[];
}) {
  const sesi = useSesi();
  const pegawai = useCrudStore("pegawai", props.pegawai).items;
  const sistem = useCrudStore("sistem", props.sistem).items;
  const layanan = useCrudStore("layanan", props.layanan).items;
  const informasi = useCrudStore("informasi", props.informasi).items;
  const download = useCrudStore("download", props.download).items;
  const faq = useCrudStore("faq", props.faq).items;

  const kartu: { label: string; nilai: number; href: string; icon: LucideIcon }[] = [
    { label: "Pegawai", nilai: pegawai.length, href: "/admin/pegawai", icon: Users },
    { label: "Sistem", nilai: sistem.length, href: "/admin/sistem", icon: AppWindow },
    { label: "Layanan", nilai: layanan.length, href: "/admin/layanan", icon: Wrench },
    { label: "Informasi", nilai: informasi.length, href: "/admin/informasi", icon: Newspaper },
    { label: "Dokumen", nilai: download.length, href: "/admin/download", icon: FileText },
    { label: "FAQ", nilai: faq.length, href: "/admin/faq", icon: HelpCircle },
  ];
  const terbaru = [...informasi]
    .sort((a, b) => b.tanggal_publish.localeCompare(a.tanggal_publish))
    .slice(0, 5);
  const tanpaPic = sistem.filter(
    (s) => s.status_kelola !== "bukan_tanggung_jawab_upatik" && s.pic_id == null,
  );

  return (
    <>
      <AdminPageHeader
        title={`Halo, ${sesi?.nama ?? "Admin"}`}
        description="Ringkasan konten situs UPA TIK."
      />
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {kartu.map(({ label, nilai, href, icon: Icon }) => (
          <li key={label}>
            <Link
              href={href}
              className="flex items-center gap-4 rounded-lg border bg-card p-5 transition-colors outline-none hover:border-primary/50 hover:bg-accent/40 focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span className="grid size-11 place-items-center rounded-lg bg-secondary text-secondary-foreground">
                <Icon className="size-5" aria-hidden />
              </span>
              <span>
                <span className="block font-mono text-2xl font-semibold tabular-nums">{nilai}</span>
                <span className="block text-sm text-muted-foreground">{label}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Informasi terbaru</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="divide-y">
              {terbaru.map((i) => (
                <li key={i.id} className="flex items-center justify-between gap-3 py-2.5">
                  <span className="min-w-0">
                    <span className="block truncate font-medium">{i.judul}</span>
                    <span className="text-xs text-muted-foreground">
                      {formatTanggal(i.tanggal_publish)}
                    </span>
                  </span>
                  <Badge variant={i.tipe === "pengumuman" ? "highlight" : "secondary"}>
                    {LABEL_TIPE_INFORMASI[i.tipe]}
                  </Badge>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Perlu perhatian</CardTitle>
          </CardHeader>
          <CardContent className="text-sm">
            {tanpaPic.length === 0 ? (
              <p className="text-muted-foreground">
                Semua sistem yang dikelola UPA TIK sudah memiliki PIC.
              </p>
            ) : (
              <>
                <p className="text-muted-foreground">
                  Sistem yang dikelola UPA TIK tetapi belum punya PIC:
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {tanpaPic.map((s) => (
                    <li key={s.id}>{s.nama}</li>
                  ))}
                </ul>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
