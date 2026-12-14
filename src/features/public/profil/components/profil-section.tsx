import { cn } from "@/lib/utils";

/** Satu bagian di halaman Profil, dengan anchor dan judul. */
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
        <div className="max-w-2xl">
          <p className="text-eyebrow text-primary">{eyebrow}</p>
          <h2 id={`${id}-judul`} className="mt-2 text-h2">
            {title}
          </h2>
          {description && <p className="mt-3 text-muted-foreground">{description}</p>}
        </div>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
