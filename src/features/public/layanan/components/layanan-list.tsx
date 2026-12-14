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
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((l) => {
          const Icon = IKON_LAYANAN[l.slug] ?? IKON_LAYANAN_UMUM;
          return (
            <li key={l.id} id={l.slug} className="scroll-mt-24 rounded-2xl border bg-card p-6">
              <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-primary to-brand text-primary-foreground">
                <Icon className="size-6" aria-hidden />
              </span>
              <h2 className="mt-5 text-h4">{l.nama}</h2>
              <p className="mt-2 text-muted-foreground">{l.deskripsi}</p>
            </li>
          );
        })}
      </ul>
      <p className="flex gap-3 rounded-2xl border border-info/30 bg-info-soft p-4 text-sm text-info-soft-foreground">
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
      <div className="flex flex-col gap-4 rounded-2xl border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-h4">Butuh bantuan terkait layanan ini?</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Cek sistem yang dikelola UPA TIK, jawaban pertanyaan umum, atau hubungi kami.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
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
