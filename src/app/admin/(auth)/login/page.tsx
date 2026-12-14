import type { Metadata } from "next";

import { LoginForm } from "@/features/admin/dashboard/components/login-form";

export const metadata: Metadata = { title: "Masuk" };

export default function LoginPage() {
  return (
    <main id="konten-utama" className="grid min-h-svh place-items-center bg-muted/40 p-4">
      <LoginForm />
    </main>
  );
}
