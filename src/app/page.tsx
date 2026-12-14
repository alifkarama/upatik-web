import { ArrowRight, Download } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { STATUS_KELOLA } from "@/lib/config/status-kelola";
import type { StatusKelola } from "@/types/sistem";

// Pratinjau design system (Fase 3). Halaman ini sementara; beranda sebenarnya dibuat di Fase 6.

const WARNA = [
  { nama: "primary", kelas: "bg-primary text-primary-foreground" },
  { nama: "secondary", kelas: "bg-secondary text-secondary-foreground" },
  { nama: "accent", kelas: "bg-accent text-accent-foreground" },
  { nama: "highlight", kelas: "bg-highlight text-highlight-foreground" },
  { nama: "muted", kelas: "bg-muted text-muted-foreground" },
  { nama: "success", kelas: "bg-success text-white" },
  { nama: "warning", kelas: "bg-warning text-highlight-foreground" },
  { nama: "info", kelas: "bg-info text-white" },
  { nama: "destructive", kelas: "bg-destructive text-white" },
];

export default function Home() {
  return (
    <main className="flex-1">
      <section className="bg-primary text-primary-foreground">
        <div className="container-page section-y">
          <Badge variant="highlight">Pratinjau Fase 3</Badge>
          <h1 className="mt-4 text-display">Design System UPA TIK</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
            Palet warna sementara, skala tipografi, spacing, dan komponen dasar untuk website UPA
            TIK Politeknik Negeri Bali.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="xl" variant="highlight">
              Akses Cepat <ArrowRight data-icon="inline-end" />
            </Button>
            <Button
              size="xl"
              variant="outline"
              className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              Lihat Katalog Sistem
            </Button>
          </div>
        </div>
      </section>

      <section className="container-page space-y-16 section-y">
        <div>
          <h2 className="text-h2">Warna</h2>
          <p className="mt-2 text-lead">Diatur di satu tempat: src/app/globals.css.</p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {WARNA.map((w) => (
              <div key={w.nama} className={`${w.kelas} rounded-lg p-4 text-sm font-medium`}>
                {w.nama}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-h2">Tipografi</h2>
          <p className="mt-2 text-lead">Plus Jakarta Sans untuk judul dan isi.</p>
          <div className="mt-6 space-y-3">
            <p className="text-display">Display</p>
            <p className="text-h1">Heading 1</p>
            <p className="text-h2">Heading 2</p>
            <p className="text-h3">Heading 3</p>
            <p className="text-h4">Heading 4</p>
            <p className="text-lead">Teks pembuka (lead) untuk ringkasan halaman.</p>
            <p className="max-w-prose">
              Teks isi. UPA TIK mengelola infrastruktur jaringan, sistem informasi akademik, dan
              layanan email kampus untuk seluruh sivitas Politeknik Negeri Bali.
            </p>
            <p className="text-sm text-muted-foreground">Teks kecil / keterangan.</p>
          </div>
        </div>

        <div>
          <h2 className="text-h2">Tombol</h2>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button>Utama</Button>
            <Button variant="highlight">Sorotan</Button>
            <Button variant="secondary">Sekunder</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Tautan</Button>
            <Button variant="destructive">Hapus</Button>
            <Button size="lg">
              <Download data-icon="inline-start" /> Unduh
            </Button>
          </div>
        </div>

        <div>
          <h2 className="text-h2">Status kelola sistem</h2>
          <p className="mt-2 text-lead">Selalu label teks + ikon + warna, tidak hanya warna.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {(Object.keys(STATUS_KELOLA) as StatusKelola[]).map((key) => {
              const s = STATUS_KELOLA[key];
              const Icon = s.icon;
              return (
                <Badge key={key} variant={s.badge}>
                  <Icon data-icon="inline-start" /> {s.label}
                </Badge>
              );
            })}
          </div>
        </div>

        <div>
          <h2 className="text-h2">Kartu dan form</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>SIAKAD</CardTitle>
                <CardDescription>Sistem informasi akademik mahasiswa dan dosen.</CardDescription>
              </CardHeader>
              <CardContent>
                <Badge variant="success">Dikelola UPA TIK</Badge>
              </CardContent>
              <CardFooter>
                <Button variant="outline" size="sm">
                  Buka sistem <ArrowRight data-icon="inline-end" />
                </Button>
              </CardFooter>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Cari dokumen</CardTitle>
                <CardDescription>Contoh input untuk pencarian di halaman Download.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Label htmlFor="cari">Kata kunci</Label>
                <Input id="cari" placeholder="Contoh: formulir akun email" />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}
