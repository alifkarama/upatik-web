import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-highlight/20 blur-3xl"
      />
      <div className="relative container-page section-y">
        <p className="text-sm font-semibold tracking-wide text-highlight uppercase">
          Politeknik Negeri Bali
        </p>
        <h1 className="mt-3 max-w-3xl text-display">
          Unit Pelaksana Akademik Teknologi Informasi dan Komunikasi
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-primary-foreground/85">
          Temukan sistem informasi kampus beserta pengelolanya, unduh dokumen resmi TIK, dan kenali
          tim UPA TIK.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/sistem" className={buttonVariants({ size: "xl", variant: "highlight" })}>
            Lihat katalog sistem <ArrowRight data-icon="inline-end" aria-hidden />
          </Link>
          <Link
            href="/download"
            className={cn(
              buttonVariants({ size: "xl", variant: "outline" }),
              "border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground",
            )}
          >
            Pusat unduhan
          </Link>
        </div>
      </div>
    </section>
  );
}
