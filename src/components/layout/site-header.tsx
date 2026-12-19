"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ExternalLink, Mail, Menu, Phone } from "lucide-react";

import { Logo } from "@/components/layout/logo";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { NAV_PUBLIK, isAktif } from "@/lib/config/navigasi";
import { PERMOHONAN_ONLINE_URL } from "@/lib/config/site";
import { cn } from "@/lib/utils";

// Desktop: tautan teks dengan penanda garis di tepi bawah header untuk halaman aktif.
const linkClass = (aktif: boolean) =>
  cn(
    "relative inline-flex h-16 items-center gap-1 px-3 text-sm font-medium transition-colors outline-none after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full hover:text-foreground focus-visible:after:bg-ring",
    aktif ? "text-foreground after:bg-primary" : "text-muted-foreground",
  );

// Menu seluler: baris setinggi 44px (target sentuh minimum).
const linkSelulerClass = (aktif: boolean) =>
  cn(
    "flex h-11 w-full items-center rounded-md px-3 text-base font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
    aktif ? "bg-secondary text-secondary-foreground" : "row-hover text-foreground",
  );

export function SiteHeader({ kontak }: { kontak: { email: string; telepon: string } }) {
  const pathname = usePathname();
  const [menuBuka, setMenuBuka] = useState(false);
  const tutup = () => setMenuBuka(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-background">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Lewati ke konten utama
      </a>
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Navigasi utama" className="hidden lg:block">
          <ul className="flex items-center">
            {NAV_PUBLIK.map((item) => {
              const aktif = isAktif(pathname, item.href);
              if (!item.children) {
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={linkClass(aktif)}
                      aria-current={pathname === item.href ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }
              return (
                <li key={item.href}>
                  <DropdownMenu>
                    <DropdownMenuTrigger className={linkClass(aktif)}>
                      {item.label}
                      <ChevronDown className="size-3.5" aria-hidden />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-60">
                      {item.children.map((child) => (
                        <DropdownMenuItem
                          key={child.href}
                          render={<Link href={child.href} />}
                          className={cn(pathname === child.href && "font-semibold text-primary")}
                        >
                          {child.label}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </li>
              );
            })}
          </ul>
        </nav>

        <a
          href={PERMOHONAN_ONLINE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "hidden px-3 lg:inline-flex",
          )}
        >
          Permohonan online <ExternalLink data-icon="inline-end" aria-hidden />
          <span className="sr-only">(membuka tab baru)</span>
        </a>

        <Sheet open={menuBuka} onOpenChange={setMenuBuka}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon-lg"
                className="size-11 lg:hidden"
                aria-label="Buka menu"
              />
            }
          >
            <Menu />
          </SheetTrigger>
          <SheetContent side="right" className="w-80 overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>
            </SheetHeader>
            <nav aria-label="Navigasi utama (seluler)" className="px-4 pb-6">
              <ul className="space-y-1">
                {NAV_PUBLIK.map((item) => (
                  <li key={item.href}>
                    {item.children ? (
                      <>
                        <p className="px-3 pt-3 pb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                          {item.label}
                        </p>
                        <ul>
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={tutup}
                                className={linkSelulerClass(pathname === child.href)}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={tutup}
                        className={linkSelulerClass(isAktif(pathname, item.href))}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto space-y-4 border-t px-4 py-6">
              <a
                href={PERMOHONAN_ONLINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ size: "xl" }), "w-full")}
              >
                Permohonan online <ExternalLink data-icon="inline-end" aria-hidden />
                <span className="sr-only">(membuka tab baru)</span>
              </a>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {kontak.email && (
                  <li>
                    <a
                      href={`mailto:${kontak.email}`}
                      className="inline-flex items-center gap-2 hover:text-foreground"
                    >
                      <Mail className="size-4" aria-hidden /> {kontak.email}
                    </a>
                  </li>
                )}
                {kontak.telepon && (
                  <li className="flex items-center gap-2">
                    <Phone className="size-4" aria-hidden /> {kontak.telepon}
                  </li>
                )}
              </ul>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
