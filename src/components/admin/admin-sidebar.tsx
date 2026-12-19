"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { NAV_ADMIN } from "@/lib/config/navigasi-admin";
import { cn } from "@/lib/utils";

export function AdminNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Navigasi admin">
      <ul className="space-y-0.5">
        {NAV_ADMIN.map(({ label, href, icon: Icon }) => {
          const aktif = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <li key={href}>
              <Link
                href={href}
                onClick={onNavigate}
                aria-current={aktif ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-sidebar-ring/50",
                  aktif
                    ? "bg-card font-semibold text-sidebar-foreground ring-1 ring-sidebar-border [&_svg]:text-primary"
                    : "text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )}
              >
                <Icon className="size-4" aria-hidden />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function AdminBrand() {
  return (
    <Link href="/admin/dashboard" className="flex items-center gap-2.5">
      <span className="grid size-8 place-items-center rounded-md bg-primary font-heading text-xs font-bold text-primary-foreground">
        TIK
      </span>
      <span className="leading-tight">
        <span className="block font-heading text-sm font-bold">Admin UPA TIK</span>
        <span className="block text-xs text-muted-foreground">Panel konten</span>
      </span>
    </Link>
  );
}

export function AdminSidebar() {
  return (
    <aside className="sticky top-0 hidden h-svh w-64 shrink-0 flex-col gap-6 border-r bg-sidebar p-4 text-sidebar-foreground lg:flex">
      <AdminBrand />
      <AdminNav />
    </aside>
  );
}
