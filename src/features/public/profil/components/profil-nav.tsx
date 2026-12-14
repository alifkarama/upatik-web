import Link from "next/link";

import { NAV_PUBLIK } from "@/lib/config/navigasi";
import { cn } from "@/lib/utils";

const PROFIL = NAV_PUBLIK.find((n) => n.label === "Profil")?.children ?? [];

/** Navigasi samping antarhalaman Profil. */
export function ProfilNav({ aktif }: { aktif: string }) {
  return (
    <nav aria-label="Halaman profil">
      <ul className="flex gap-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
        {PROFIL.map((p) => {
          const isAktif = aktif === p.href;
          return (
            <li key={p.href} className="shrink-0">
              <Link
                href={p.href}
                aria-current={isAktif ? "page" : undefined}
                className={cn(
                  "block rounded-md px-3 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  isAktif
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground/80 hover:bg-accent hover:text-accent-foreground",
                )}
              >
                {p.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Tata letak halaman profil: navigasi samping + konten. */
export function ProfilShell({ aktif, children }: { aktif: string; children: React.ReactNode }) {
  return (
    <div className="container-page grid gap-8 py-10 lg:grid-cols-[14rem_1fr] lg:py-14">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <ProfilNav aktif={aktif} />
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
