import Link from "next/link";
import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";

import { StatusKelolaBadge } from "@/components/common/status-kelola-badge";
import { buttonVariants } from "@/components/ui/button";
import { SistemLogo } from "@/features/public/sistem/components/sistem-logo";
import { deskripsiSingkat } from "@/lib/format";
import { PERMOHONAN_ONLINE_URL } from "@/lib/config/site";
import { cn } from "@/lib/utils";
import type { Sistem } from "@/types/sistem";

// Posisi kartu sistem yang "melayang" di sisi kanan hero (layar lebar).
const POSISI_KARTU = [
  "top-0 left-6 -rotate-3",
  "top-36 right-0 rotate-2",
  "top-72 left-0 -rotate-1",
];

export function Hero({ sistem }: { sistem: Sistem[] }) {
  return (
    <section className="relative isolate overflow-hidden bg-aurora text-ink-foreground">
      {/* Dekorasi: lingkaran orbit tipis */}
      <svg
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 -z-10 size-[44rem] text-ink-foreground/10"
        viewBox="0 0 400 400"
        fill="none"
      >
        <circle cx="200" cy="200" r="120" stroke="currentColor" />
        <circle cx="200" cy="200" r="160" stroke="currentColor" />
        <circle cx="200" cy="200" r="199" stroke="currentColor" strokeDasharray="2 6" />
      </svg>

      <div className="container-page grid items-center gap-12 pt-16 pb-36 md:pt-24 md:pb-44 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-ink-foreground/15 bg-ink-foreground/5 px-3.5 py-1.5 text-sm font-medium text-ink-foreground/90 backdrop-blur">
            <Sparkles className="size-4 text-highlight" aria-hidden />
            UPA TIK Politeknik Negeri Bali
          </p>
          <h1 className="mt-6 text-4xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            Teknologi informasi yang{" "}
            <span className="bg-gradient-to-r from-highlight to-brand bg-clip-text text-transparent">
              menggerakkan kampus
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-foreground/75">
            Temukan sistem informasi kampus beserta pengelolanya, kenali layanan dan tim UPA TIK,
            serta unduh dokumen resmi TIK di satu tempat.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/sistem"
              className={cn(
                buttonVariants({ size: "xl", variant: "highlight" }),
                "w-full sm:w-auto",
              )}
            >
              Katalog sistem <ArrowRight data-icon="inline-end" aria-hidden />
            </Link>
            <Link
              href="/layanan"
              className={cn(
                buttonVariants({ size: "xl", variant: "outline" }),
                "w-full border-ink-foreground/25 bg-ink-foreground/5 text-ink-foreground backdrop-blur hover:bg-ink-foreground/15 hover:text-ink-foreground sm:w-auto",
              )}
            >
              Layanan kami
            </Link>
            <a
              href={PERMOHONAN_ONLINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "xl", variant: "outline" }),
                "w-full border-ink-foreground/25 bg-ink-foreground/5 text-ink-foreground backdrop-blur hover:bg-ink-foreground/15 hover:text-ink-foreground sm:w-auto",
              )}
            >
              Permohonan online <ExternalLink data-icon="inline-end" aria-hidden />
            </a>
          </div>
        </div>

        {sistem.length > 0 && (
          <ul aria-label="Contoh sistem di katalog" className="relative hidden h-[26rem] lg:block">
            {sistem.slice(0, POSISI_KARTU.length).map((s, i) => (
              <li
                key={s.id}
                className={cn(
                  "absolute w-72 rounded-2xl border border-ink-foreground/15 bg-card p-4 text-card-foreground shadow-2xl shadow-ink/40 transition-transform duration-300 hover:rotate-0",
                  POSISI_KARTU[i],
                )}
              >
                <Link
                  href={`/sistem/${s.slug}`}
                  className="flex items-center gap-3 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <SistemLogo sistem={s} />
                  <span className="min-w-0">
                    <span className="block font-semibold">{s.nama}</span>
                    <span className="line-clamp-1 text-xs text-muted-foreground">
                      {deskripsiSingkat(s.deskripsi)}
                    </span>
                  </span>
                </Link>
                <StatusKelolaBadge status={s.status_kelola} className="mt-3" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
