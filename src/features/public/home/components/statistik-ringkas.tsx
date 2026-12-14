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
      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ label, nilai, icon: Icon }) => (
          <div key={label} className="flex items-center gap-4 rounded-xl border bg-card p-5">
            <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-secondary text-secondary-foreground">
              <Icon className="size-5" aria-hidden />
            </div>
            <div className="flex flex-col-reverse">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="text-2xl font-bold">{nilai}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}
