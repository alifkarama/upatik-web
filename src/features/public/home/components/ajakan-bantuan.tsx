import Link from "next/link";
import { ArrowRight, MessagesSquare } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Pita ajakan di akhir beranda: arahkan ke FAQ dan Kontak (tanpa form). */
export function AjakanBantuan() {
  return (
    <section aria-labelledby="ajakan-bantuan" className="container-page pb-14 md:pb-18 lg:pb-24">
      <div className="relative isolate overflow-hidden rounded-3xl bg-aurora px-6 py-12 text-ink-foreground sm:px-12 md:py-16">
        <MessagesSquare
          aria-hidden
          className="absolute -right-6 -bottom-8 -z-10 size-56 text-ink-foreground/5"
        />
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 id="ajakan-bantuan" className="text-h2">
              Punya pertanyaan seputar layanan TIK?
            </h2>
            <p className="mt-3 text-ink-foreground/75">
              Cek jawaban atas pertanyaan yang sering diajukan, atau hubungi kami lewat kontak resmi
              UPA TIK.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/faq" className={buttonVariants({ size: "xl", variant: "highlight" })}>
              Lihat FAQ <ArrowRight data-icon="inline-end" aria-hidden />
            </Link>
            <Link
              href="/kontak"
              className={cn(
                buttonVariants({ size: "xl", variant: "outline" }),
                "border-ink-foreground/25 bg-transparent text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground",
              )}
            >
              Hubungi kami
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
