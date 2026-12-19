import { cn } from "@/lib/utils";

/** Satu bagian di halaman Profil, dengan anchor dan judul rata kiri. */
export function ProfilSection({
  id,
  title,
  description,
  muted = false,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  muted?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-judul`}
      className={cn("scroll-mt-32 section-y", muted ? "border-y bg-muted" : "")}
    >
      <div className="container-page">
        <div className="max-w-2xl">
          <h2 id={`${id}-judul`} className="text-h2">
            {title}
          </h2>
          {description && <p className="mt-3 text-muted-foreground">{description}</p>}
        </div>
        <div className="mt-8 md:mt-10">{children}</div>
      </div>
    </section>
  );
}

/** Kolom teks (rich text) dengan lebar baca nyaman, tanpa kotak. */
export function ProfilKartuTeks({ children }: { children: React.ReactNode }) {
  return <div className="max-w-3xl text-lg">{children}</div>;
}
