import Link from "next/link";
import { SearchX } from "lucide-react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { buttonVariants } from "@/components/ui/button";
import { getSiteSetting } from "@/services/site-setting";

export default async function NotFound() {
  const setting = await getSiteSetting();
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <SiteHeader kontak={{ email: setting.email, telepon: setting.telepon }} />
      <main
        id="konten-utama"
        className="container-page grid flex-1 place-items-center section-y text-center"
      >
        <div>
          <div className="mx-auto grid size-16 place-items-center rounded-full bg-secondary text-secondary-foreground">
            <SearchX className="size-8" aria-hidden />
          </div>
          <p className="mt-6 text-sm font-semibold text-primary">404</p>
          <h1 className="mt-2 text-h1">Halaman tidak ditemukan</h1>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            Halaman yang Anda cari tidak ada atau sudah dipindahkan.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className={buttonVariants({ size: "lg" })}>
              Kembali ke beranda
            </Link>
            <Link href="/sistem" className={buttonVariants({ size: "lg", variant: "outline" })}>
              Lihat katalog sistem
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter setting={setting} />
    </div>
  );
}
