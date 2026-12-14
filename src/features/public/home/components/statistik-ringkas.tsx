import { AppWindow, FileText, Users, Newspaper, type LucideIcon } from "lucide-react";

export interface Statistik {
  sistem: number;
  pegawai: number;
  dokumen: number;
  informasi: number;
}

/** Statistik ringkas beranda (hasil query count, bukan entity baru). */
export function StatistikRingkas({ data }: { data: Statistik }) {
  const items: { label: string; nilai: number; icon: LucideIcon }[] = [
    { label: "Sistem tercatat", nilai: data.sistem, icon: AppWindow },
    { label: "Pegawai UPA TIK", nilai: data.pegawai, icon: Users },
    { label: "Dokumen resmi", nilai: data.dokumen, icon: FileText },
    { label: "Berita dan pengumuman", nilai: data.informasi, icon: Newspaper },
  ];
  return (
    <section aria-label="Statistik ringkas" className="container-page pt-14">
      <p className="text-eyebrow text-muted-foreground">02 / Dalam angka</p>
      <dl className="mt-4 grid gap-px overflow-hidden rounded-md border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ label, nilai, icon: Icon }) => (
          <div key={label} className="flex flex-col gap-6 bg-card p-5">
            <Icon className="size-5 text-primary" aria-hidden />
            <div className="flex flex-col-reverse gap-1">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="font-mono text-4xl font-semibold tracking-tight tabular-nums">
                {String(nilai).padStart(2, "0")}
              </dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}
