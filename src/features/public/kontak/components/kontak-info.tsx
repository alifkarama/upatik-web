import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
  type LucideIcon,
} from "lucide-react";

import type { SiteSetting } from "@/types/site-setting";

function Baris({
  icon: Icon,
  label,
  children,
}: {
  icon: LucideIcon;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-4">
      <div className="grid size-10 shrink-0 place-items-center rounded-lg bg-secondary text-secondary-foreground">
        <Icon className="size-5" aria-hidden />
      </div>
      <div>
        <p className="text-sm font-semibold">{label}</p>
        <div className="mt-0.5 text-muted-foreground">{children}</div>
      </div>
    </li>
  );
}

export function KontakInfo({ setting }: { setting: SiteSetting }) {
  const wa = setting.whatsapp.replace(/\D/g, "");
  const sosmed = [
    { nama: "Instagram", url: setting.instagram_url },
    ...setting.media_sosial_lain,
  ].filter((s) => s.url);
  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <ul className="space-y-6">
        <Baris icon={MapPin} label="Alamat">
          {setting.alamat}
        </Baris>
        <Baris icon={Mail} label="Email">
          <a href={`mailto:${setting.email}`} className="text-primary hover:underline">
            {setting.email}
          </a>
        </Baris>
        <Baris icon={Phone} label="Telepon">
          {setting.telepon}
        </Baris>
        {wa && (
          <Baris icon={MessageCircle} label="WhatsApp">
            <a
              href={`https://wa.me/${wa}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              +{wa}
            </a>
          </Baris>
        )}
        {setting.jam_kerja && (
          <Baris icon={Clock} label="Jam layanan">
            {setting.jam_kerja}
          </Baris>
        )}
        {sosmed.length > 0 && (
          <Baris icon={Share2} label="Media sosial resmi">
            <ul className="flex flex-wrap gap-x-4 gap-y-1">
              {sosmed.map((s) => (
                <li key={s.nama}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    {s.nama}
                  </a>
                </li>
              ))}
            </ul>
          </Baris>
        )}
      </ul>
      <div className="space-y-3">
        <div className="overflow-hidden rounded-2xl border bg-muted">
          {setting.maps_embed ? (
            <iframe
              src={setting.maps_embed}
              title="Peta lokasi UPA TIK"
              className="aspect-[4/3] h-full min-h-72 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="grid aspect-[4/3] min-h-72 place-items-center p-6 text-center text-muted-foreground">
              <MapPin className="size-10" aria-hidden />
            </div>
          )}
        </div>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(setting.alamat)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          <MapPin className="size-4" aria-hidden /> Buka lokasi di Google Maps
          <ExternalLink className="size-3.5" aria-hidden />
          <span className="sr-only">(membuka tab baru)</span>
        </a>
      </div>
    </div>
  );
}
