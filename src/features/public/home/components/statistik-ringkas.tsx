import { AppWindow, FileText, Newspaper, Users, type LucideIcon } from "lucide-react";

export interface Statistik {
  sistem: number;
  pegawai: number;
  dokumen: number;
  informasi: number;
}

/** Kartu statistik yang "mengambang" menimpa bagian bawah hero. */
export function StatistikRingkas({ data }: { data: Statistik }) {
  const items: { label: string; nilai: number; icon: LucideIcon }[] = [
    { label: "Sistem tercatat", nilai: data.sistem, icon: AppWindow },
    { label: "Pegawai UPA TIK", nilai: data.pegawai, icon: Users },
    { label: "Dokumen resmi", nilai: data.dokumen, icon: FileText },
    { label: "Berita dan pengumuman", nilai: data.informasi, icon: Newspaper },
  ];
  return (
    <section
      aria-label="Statistik ringkas"
      className="relative z-10 container-page -mt-24 md:-mt-28"
    >
      <dl className="grid grid-cols-2 gap-y-8 rounded-3xl border bg-card p-6 shadow-2xl shadow-primary/10 sm:p-8 lg:grid-cols-4 lg:divide-x">
        {items.map(({ label, nilai, icon: Icon }) => (
          <div key={label} className="flex flex-col items-center gap-3 px-2 text-center lg:px-6">
            <span className="grid size-12 place-items-center rounded-2xl bg-secondary text-primary">
              <Icon className="size-6" aria-hidden />
            </span>
            <div className="flex flex-col-reverse gap-1">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="text-gradient text-4xl font-extrabold tracking-tight tabular-nums md:text-5xl">
                {nilai}
              </dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}
