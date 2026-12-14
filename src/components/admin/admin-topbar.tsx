"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ExternalLink, LogOut, Menu, RotateCcw } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { logout } from "@/lib/admin/use-sesi";
import { resetSemuaData } from "@/lib/admin/use-crud-store";
import { USE_DUMMY } from "@/lib/config/api";
import { inisial } from "@/lib/format";
import type { User } from "@/types/user";

import { AdminBrand, AdminNav } from "./admin-sidebar";

export function AdminTopbar({ user }: { user: User }) {
  const router = useRouter();
  const [menuBuka, setMenuBuka] = useState(false);

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur lg:px-6">
      <Sheet open={menuBuka} onOpenChange={setMenuBuka}>
        <SheetTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label="Buka menu admin"
            />
          }
        >
          <Menu />
        </SheetTrigger>
        <SheetContent side="left" className="w-72 gap-6 bg-sidebar p-4">
          <SheetTitle className="sr-only">Menu admin</SheetTitle>
          <AdminBrand />
          <AdminNav onNavigate={() => setMenuBuka(false)} />
        </SheetContent>
      </Sheet>

      <div className="flex-1" />

      <Link href="/" target="_blank" className={buttonVariants({ variant: "ghost", size: "sm" })}>
        Lihat situs <ExternalLink data-icon="inline-end" aria-hidden />
      </Link>

      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button variant="ghost" className="gap-2 px-1.5" aria-label="Menu akun" />}
        >
          <span className="grid size-7 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
            {inisial(user.nama)}
          </span>
          <span className="hidden text-sm sm:inline">{user.nama}</span>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuGroup>
            <DropdownMenuLabel>
              <span className="block font-medium text-foreground">{user.nama}</span>
              <span className="block text-xs font-normal">{user.email}</span>
            </DropdownMenuLabel>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          {USE_DUMMY && (
            <DropdownMenuItem onClick={() => resetSemuaData()}>
              <RotateCcw /> Kembalikan data contoh
            </DropdownMenuItem>
          )}
          <DropdownMenuItem
            onClick={async () => {
              await logout();
              router.replace("/admin/login");
            }}
          >
            <LogOut /> Keluar
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
