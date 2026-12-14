"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import { useSesi } from "@/lib/admin/use-sesi";

import { AdminSidebar } from "./admin-sidebar";
import { AdminTopbar } from "./admin-topbar";

/** Layout terproteksi panel admin. Sesi tidak valid / belum login → diarahkan ke /admin/login. */
export function AdminShell({ children }: { children: React.ReactNode }) {
  const user = useSesi();
  const router = useRouter();

  useEffect(() => {
    if (user === null) router.replace("/admin/login");
  }, [user, router]);

  if (!user) {
    return (
      <div className="grid min-h-svh place-items-center text-muted-foreground" role="status">
        <Loader2 className="size-6 animate-spin" aria-hidden />
        <span className="sr-only">Memeriksa sesi…</span>
      </div>
    );
  }

  return (
    <div className="flex min-h-svh bg-muted/40">
      <AdminSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <AdminTopbar user={user} />
        <main id="konten-utama" className="flex-1 p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
