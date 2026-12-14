"use client";

import { useEffect } from "react";
import { RefreshCw, ServerCrash } from "lucide-react";

import { Button } from "@/components/ui/button";

/** Halaman galat umum, mis. saat API Laravel tidak dapat dihubungi. */
export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="grid min-h-svh place-items-center px-6 text-center">
      <div className="max-w-md">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-muted text-muted-foreground">
          <ServerCrash className="size-7" aria-hidden />
        </span>
        <h1 className="mt-5 text-h3">Data belum dapat dimuat</h1>
        <p className="mt-2 text-muted-foreground">
          Server sedang tidak dapat dihubungi. Coba lagi beberapa saat lagi.
        </p>
        <Button className="mt-6" onClick={() => unstable_retry()}>
          <RefreshCw data-icon="inline-start" aria-hidden /> Coba lagi
        </Button>
      </div>
    </main>
  );
}
