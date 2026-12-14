import Link from "next/link";
import { Mail, Phone } from "lucide-react";

import { AvatarPegawai } from "@/components/common/avatar-pegawai";
import { StatusKelolaBadge } from "@/components/common/status-kelola-badge";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LABEL_KATEGORI_JABATAN } from "@/lib/config/label";
import type { Pegawai } from "@/types/pegawai";
import type { Sistem } from "@/types/sistem";

export function PegawaiDetail({
  pegawai,
  atasan,
  sistemPic,
  onPilihPegawai,
}: {
  pegawai: Pegawai;
  atasan: Pegawai | null;
  sistemPic: Sistem[];
  /** Bila diisi (mis. di modal), atasan dibuka di tempat alih-alih pindah halaman. */
  onPilihPegawai?: (p: Pegawai) => void;
}) {
  const adaKontak = Boolean(pegawai.email || pegawai.no_telp);
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <AvatarPegawai nama={pegawai.nama} foto={pegawai.foto} className="size-28 text-2xl" />
        <div>
          <Badge variant="secondary">{LABEL_KATEGORI_JABATAN[pegawai.kategori_jabatan]}</Badge>
          <h2 className="mt-2 text-h2">{pegawai.nama}</h2>
          <p className="mt-1 text-lg text-muted-foreground">{pegawai.jabatan}</p>
        </div>
      </div>

      {(adaKontak || atasan) && (
        <div className="grid gap-4 md:grid-cols-2">
          {adaKontak && (
            <Card>
              <CardHeader>
                <CardTitle>Kontak</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                {pegawai.email && (
                  <a
                    href={`mailto:${pegawai.email}`}
                    className="flex items-center gap-2 text-primary hover:underline"
                  >
                    <Mail className="size-4" aria-hidden /> {pegawai.email}
                  </a>
                )}
                {pegawai.no_telp && (
                  <p className="flex items-center gap-2">
                    <Phone className="size-4" aria-hidden /> {pegawai.no_telp}
                  </p>
                )}
              </CardContent>
            </Card>
          )}
          {atasan && (
            <Card>
              <CardHeader>
                <CardTitle>Atasan langsung</CardTitle>
              </CardHeader>
              <CardContent className="text-sm">
                {onPilihPegawai ? (
                  <button
                    type="button"
                    onClick={() => onPilihPegawai(atasan)}
                    className="text-left font-medium text-primary hover:underline"
                  >
                    {atasan.nama}
                    <span className="block font-normal text-muted-foreground">
                      {atasan.jabatan}
                    </span>
                  </button>
                ) : (
                  <Link
                    href={`/profil/pegawai/${atasan.slug}`}
                    className="font-medium text-primary hover:underline"
                  >
                    {atasan.nama}
                    <span className="block font-normal text-muted-foreground">
                      {atasan.jabatan}
                    </span>
                  </Link>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {pegawai.bidang_keahlian.length > 0 && (
        <section aria-labelledby="keahlian">
          <h3 id="keahlian" className="text-h4">
            Bidang keahlian
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {pegawai.bidang_keahlian.map((k) => (
              <li key={k}>
                <Badge variant="outline" className="h-7 px-3 text-sm">
                  {k}
                </Badge>
              </li>
            ))}
          </ul>
        </section>
      )}

      {sistemPic.length > 0 && (
        <section aria-labelledby="sistem-pic">
          <h3 id="sistem-pic" className="text-h4">
            Sistem yang menjadi tanggung jawab
          </h3>
          <ul className="mt-3 divide-y rounded-xl border">
            {sistemPic.map((s) => (
              <li
                key={s.id}
                className="flex flex-wrap items-center justify-between gap-2 px-4 py-3"
              >
                <Link href={`/sistem/${s.slug}`} className="font-medium hover:underline">
                  {s.nama}
                </Link>
                <StatusKelolaBadge status={s.status_kelola} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
