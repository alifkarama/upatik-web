import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Pagination berbasis URL (?page=N) untuk halaman server.
 * `buatHref` menyusun URL untuk nomor halaman tertentu, sehingga filter lain tetap terbawa.
 */
export function PaginationNav({
  page,
  totalPages,
  buatHref,
}: {
  page: number;
  totalPages: number;
  buatHref: (page: number) => string;
}) {
  if (totalPages <= 1) return null;
  const nomor = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Navigasi halaman" className="flex items-center justify-center gap-1">
      <PageLink href={buatHref(page - 1)} disabled={page <= 1} label="Halaman sebelumnya">
        <ChevronLeft />
      </PageLink>
      {nomor.map((n) => (
        <Link
          key={n}
          href={buatHref(n)}
          aria-current={n === page ? "page" : undefined}
          className={cn(
            buttonVariants({ variant: n === page ? "default" : "ghost", size: "icon" }),
          )}
        >
          {n}
        </Link>
      ))}
      <PageLink href={buatHref(page + 1)} disabled={page >= totalPages} label="Halaman berikutnya">
        <ChevronRight />
      </PageLink>
    </nav>
  );
}

function PageLink({
  href,
  disabled,
  label,
  children,
}: {
  href: string;
  disabled: boolean;
  label: string;
  children: React.ReactNode;
}) {
  if (disabled) {
    return (
      <span
        aria-disabled="true"
        className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "opacity-40")}
      >
        {children}
        <span className="sr-only">{label}</span>
      </span>
    );
  }
  return (
    <Link
      href={href}
      aria-label={label}
      className={buttonVariants({ variant: "ghost", size: "icon" })}
    >
      {children}
    </Link>
  );
}
