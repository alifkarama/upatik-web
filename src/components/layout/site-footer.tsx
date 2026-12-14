import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { NAV_PUBLIK } from "@/lib/config/navigasi";
import type { SiteSetting } from "@/types/site-setting";

export function SiteFooter({ setting }: { setting: SiteSetting }) {
  const sosmed = [
    { nama: "Instagram", url: setting.instagram_url },
    ...setting.media_sosial_lain,
  ].filter((s) => s.url);

  return (
    <footer className="mt-auto bg-primary text-primary-foreground grid-on-primary">
      <div className="container-page grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4 lg:col-span-2">
          <Logo inverse />
          <p className="max-w-md text-sm text-primary-foreground/80">
            Unit Pelaksana Akademik Teknologi Informasi dan Komunikasi. Pusat informasi profil,
            katalog sistem informasi kampus, dan dokumen resmi TIK.
          </p>
          <ul className="space-y-2 text-sm text-primary-foreground/90">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden /> {setting.alamat}
            </li>
            <li className="flex gap-2">
              <Mail className="mt-0.5 size-4 shrink-0" aria-hidden />
              <a href={`mailto:${setting.email}`} className="underline-offset-4 hover:underline">
                {setting.email}
              </a>
            </li>
            <li className="flex gap-2">
              <Phone className="mt-0.5 size-4 shrink-0" aria-hidden /> {setting.telepon}
            </li>
            <li className="flex gap-2">
              <Clock className="mt-0.5 size-4 shrink-0" aria-hidden /> {setting.jam_kerja}
            </li>
          </ul>
        </div>

        <nav aria-label="Tautan footer">
          <h2 className="text-sm font-semibold">Jelajahi</h2>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-primary-foreground/80 md:grid-cols-1">
            {NAV_PUBLIK.filter((n) => n.href !== "/").map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="underline-offset-4 hover:text-primary-foreground hover:underline"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold">Media Sosial Resmi</h2>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/80">
            {sosmed.map((s) => (
              <li key={s.nama}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 hover:text-primary-foreground hover:underline"
                >
                  {s.nama}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <p className="container-page py-5 text-xs text-primary-foreground/70">
          © {new Date().getFullYear()} {setting.nama_situs}. Hak cipta dilindungi.
        </p>
      </div>
    </footer>
  );
}
