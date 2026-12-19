"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Info, LogIn } from "lucide-react";

import { FormField, ariaField } from "@/components/admin/form-field";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MOCK_PASSWORD } from "@/lib/admin/mock-auth";
import { login, useSesi } from "@/lib/admin/use-sesi";
import { USE_DUMMY } from "@/lib/config/api";

export function LoginForm() {
  const router = useRouter();
  const sesi = useSesi();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [proses, setProses] = useState(false);

  useEffect(() => {
    if (sesi) router.replace("/admin/dashboard");
  }, [sesi, router]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Email dan kata sandi wajib diisi.");
      return;
    }
    setProses(true);
    const galat = await login(email, password);
    setProses(false);
    if (galat) {
      setError(galat);
      return;
    }
    router.replace("/admin/dashboard");
  };

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <span className="mb-2 grid size-10 place-items-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
          TIK
        </span>
        <CardTitle className="text-h4">Masuk Admin UPA TIK</CardTitle>
        <CardDescription>Khusus staf UPA TIK yang mengelola konten situs.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} noValidate className="space-y-4">
          <FormField id="email" label="Email">
            <Input
              {...ariaField("email", error ?? undefined)}
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11"
            />
          </FormField>
          <FormField id="password" label="Kata sandi" error={error ?? undefined}>
            <Input
              {...ariaField("password", error ?? undefined)}
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-11"
            />
          </FormField>
          <Button type="submit" size="xl" className="w-full" disabled={proses}>
            <LogIn data-icon="inline-start" aria-hidden /> {proses ? "Memeriksa…" : "Masuk"}
          </Button>
        </form>
        {USE_DUMMY && (
          <p className="mt-4 flex gap-2 rounded-lg bg-info-soft p-3 text-xs text-info-soft-foreground">
            <Info className="size-4 shrink-0" aria-hidden />
            <span>
              Mode contoh (belum terhubung server): masuk dengan <strong>admin@contoh.ac.id</strong>{" "}
              dan kata sandi <strong>{MOCK_PASSWORD}</strong>.
            </span>
          </p>
        )}
      </CardContent>
    </Card>
  );
}
