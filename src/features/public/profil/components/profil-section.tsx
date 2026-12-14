import { cn } from "@/lib/utils";

/** Satu bagian di halaman Profil, dengan anchor dan judul rata tengah. */
export function ProfilSection({
  id,
  eyebrow,
  title,
  description,
  muted = false,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  muted?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-judul`}
      className={cn("scroll-mt-32 section-y", muted && "bg-muted/50")}
    >
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-eyebrow text-primary">{eyebrow}</p>
          <h2 id={`${id}-judul`} className="mt-2 text-h2">
            {title}
          </h2>
          {description && <p className="mt-3 text-muted-foreground">{description}</p>}
        </div>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

/** Kotak konten teks (rich text) yang rata tengah dengan lebar baca nyaman. */
export function ProfilKartuTeks({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-3xl rounded-2xl border bg-card p-6 shadow-sm sm:p-10">
      {children}
    </div>
  );
}
