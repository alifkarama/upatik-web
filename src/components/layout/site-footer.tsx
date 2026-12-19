import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { NAV_PUBLIK } from "@/lib/config/navigasi";
import { PERMOHONAN_ONLINE_URL, PNB_URL } from "@/lib/config/site";
import type { SiteSetting } from "@/types/site-setting";

export function SiteFooter({ setting }: { setting: SiteSetting }) {
  const sosmed = [
    { nama: "Instagram", url: setting.instagram_url },
    ...setting.media_sosial_lain,
  ].filter((s) => s.url);
  const tautan = [
    { nama: "Permohonan Online", url: PERMOHONAN_ONLINE_URL },
    { nama: "Politeknik Negeri Bali", url: PNB_URL },
    ...sosmed,
  ];

  return (
    <footer className="mt-auto bg-ink text-ink-foreground">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
        <div className="space-y-5 md:col-span-2 lg:col-span-1">
          <Logo inverse />
          <p className="max-w-md text-sm text-ink-foreground/80">
            Unit Penunjang Akademik Teknologi Informasi dan Komunikasi Politeknik Negeri Bali. Pusat
            informasi profil, katalog sistem informasi kampus, dan dokumen resmi TIK.
          </p>
          <ul className="space-y-2.5 text-sm text-ink-foreground/85">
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
            {setting.jam_kerja && (
              <li className="flex gap-2">
                <Clock className="mt-0.5 size-4 shrink-0" aria-hidden /> {setting.jam_kerja}
              </li>
            )}
          </ul>
        </div>

        <nav aria-label="Tautan footer">
          <h2 className="font-heading text-sm font-semibold text-highlight">Jelajahi</h2>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-ink-foreground/80 md:grid-cols-1">
            {NAV_PUBLIK.filter((n) => n.href !== "/").map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className="underline-offset-4 hover:text-ink-foreground hover:underline"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-heading text-sm font-semibold text-highlight">Tautan</h2>
          <ul className="mt-4 space-y-2 text-sm text-ink-foreground/80">
            {tautan.map((s) => (
              <li key={s.nama}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline-offset-4 hover:text-ink-foreground hover:underline"
                >
                  {s.nama}
                  <ArrowUpRight className="size-3.5" aria-hidden />
                  <span className="sr-only">(membuka tab baru)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10">
        <p className="container-page py-5 text-xs text-ink-foreground/70">
          © {new Date().getFullYear()} {setting.nama_situs}. Hak cipta dilindungi.
        </p>
      </div>
    </footer>
  );
}
