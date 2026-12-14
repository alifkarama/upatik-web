import { Button } from "@/components/ui/button";

// Halaman sementara Fase 1 (Foundation). Beranda sebenarnya dibuat di Fase 6.
export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">
        Website UPA TIK Politeknik Negeri Bali
      </h1>
      <p className="max-w-md text-muted-foreground">
        Fondasi proyek: Next.js, TypeScript, Tailwind CSS, dan shadcn/ui.
      </p>
      <Button>Komponen shadcn/ui berjalan</Button>
    </main>
  );
}
