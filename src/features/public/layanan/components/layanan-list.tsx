import { ArrowRight, Info } from "lucide-react";
import Link from "next/link";

import { EmptyState } from "@/components/common/empty-state";
import { buttonVariants } from "@/components/ui/button";
import { IKON_LAYANAN, IKON_LAYANAN_UMUM } from "@/lib/config/ikon-layanan";
import { PERMOHONAN_ONLINE_URL } from "@/lib/config/site";
import type { Layanan } from "@/types/layanan";

export function LayananList({ items }: { items: Layanan[] }) {
  if (items.length === 0) return <EmptyState title="Belum ada layanan" />;
  return (
    <div className="space-y-8">
      <ul className="grid gap-x-12 sm:grid-cols-2">
        {items.map((l) => {
          const Icon = IKON_LAYANAN[l.slug] ?? IKON_LAYANAN_UMUM;
          return (
            <li
              key={l.id}
              id={l.slug}
              className="grid scroll-mt-24 grid-cols-[auto_1fr] gap-x-5 border-t py-7"
            >
              <Icon className="mt-0.5 size-6 text-primary" aria-hidden />
              <div>
                <h2 className="text-h4">{l.nama}</h2>
                <p className="mt-1.5 text-muted-foreground">{l.deskripsi}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="flex gap-3 rounded-xl bg-info-soft p-4 text-sm text-info-soft-foreground">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
        <span>
          Halaman ini bersifat informatif. Permohonan layanan diajukan melalui{" "}
          <a
            href={PERMOHONAN_ONLINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline underline-offset-4"
          >
            Permohonan Online
          </a>{" "}
          dengan akun SION.
        </span>
      </p>
      <div className="flex flex-col gap-4 rounded-xl border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-h4">Butuh bantuan terkait layanan ini?</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Cek sistem yang dikelola UPA TIK, jawaban pertanyaan umum, atau hubungi kami.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 [&>a]:h-10 [&>a]:px-3.5">
          <Link href="/sistem" className={buttonVariants({ variant: "outline" })}>
            Katalog sistem
          </Link>
          <Link href="/faq" className={buttonVariants({ variant: "outline" })}>
            FAQ
          </Link>
          <Link href="/kontak" className={buttonVariants()}>
            Hubungi kami <ArrowRight data-icon="inline-end" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}
