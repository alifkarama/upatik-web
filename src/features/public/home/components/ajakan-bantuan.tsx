import Link from "next/link";
import { ArrowRight, CircleHelp, Phone, type LucideIcon } from "lucide-react";

const TUJUAN: { href: string; judul: string; keterangan: string; icon: LucideIcon }[] = [
  {
    href: "/faq",
    judul: "Lihat FAQ",
    keterangan: "Jawaban atas pertanyaan yang sering diajukan.",
    icon: CircleHelp,
  },
  {
    href: "/kontak",
    judul: "Hubungi kami",
    keterangan: "Email, telepon, dan alamat kantor UPA TIK.",
    icon: Phone,
  },
];

/** Penutup beranda: arahkan ke FAQ dan Kontak (tanpa form). */
export function AjakanBantuan() {
  return (
    <section aria-labelledby="ajakan-bantuan" className="border-t">
      <div className="container-page grid gap-8 section-y lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
        <div>
          <h2 id="ajakan-bantuan" className="text-h2">
            Punya pertanyaan seputar layanan TIK?
          </h2>
          <p className="mt-3 text-muted-foreground">
            Cek jawaban atas pertanyaan yang sering diajukan, atau hubungi kami lewat kontak resmi
            UPA TIK.
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {TUJUAN.map(({ href, judul, keterangan, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex h-full press flex-col rounded-xl border bg-card p-6 outline-none hover:border-primary/40 focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <Icon className="size-6 text-primary" aria-hidden />
                <span className="mt-6 flex items-center justify-between gap-2 font-heading text-lg font-bold">
                  {judul}
                  <ArrowRight
                    className="size-5 text-primary transition-transform duration-200 ease-(--ease-out) group-hover:translate-x-1"
                    aria-hidden
                  />
                </span>
                <span className="mt-1 text-sm text-muted-foreground">{keterangan}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
