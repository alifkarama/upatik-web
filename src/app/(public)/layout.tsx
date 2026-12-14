import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getSiteSetting } from "@/services/site-setting";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const setting = await getSiteSetting();
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <SiteHeader kontak={{ email: setting.email, telepon: setting.telepon }} />
      <main id="konten-utama" className="flex-1">
        {children}
      </main>
      <SiteFooter setting={setting} />
    </div>
  );
}
