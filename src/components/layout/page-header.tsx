import Link from "next/link";
import { Fragment } from "react";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export interface Crumb {
  label: string;
  href?: string;
}

/** Judul halaman dalam + breadcrumb. Beranda otomatis menjadi crumb pertama. */
export function PageHeader({
  title,
  description,
  breadcrumb = [],
  children,
}: {
  title: string;
  description?: string;
  breadcrumb?: Crumb[];
  children?: React.ReactNode;
}) {
  const crumbs: Crumb[] = [{ label: "Beranda", href: "/" }, ...breadcrumb];
  return (
    <section className="relative isolate overflow-hidden bg-sky-wash">
      <svg
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 -z-10 size-96 text-primary/10"
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle cx="100" cy="100" r="60" stroke="currentColor" />
        <circle cx="100" cy="100" r="80" stroke="currentColor" />
        <circle cx="100" cy="100" r="99" stroke="currentColor" strokeDasharray="2 5" />
      </svg>
      <div className="container-page py-12 md:py-16">
        <Breadcrumb>
          <BreadcrumbList>
            {crumbs.map((c, i) => {
              const terakhir = i === crumbs.length - 1;
              return (
                <Fragment key={`${c.label}-${i}`}>
                  <BreadcrumbItem>
                    {terakhir || !c.href ? (
                      <BreadcrumbPage>{c.label}</BreadcrumbPage>
                    ) : (
                      <BreadcrumbLink render={<Link href={c.href} />}>{c.label}</BreadcrumbLink>
                    )}
                  </BreadcrumbItem>
                  {!terakhir && <BreadcrumbSeparator />}
                </Fragment>
              );
            })}
          </BreadcrumbList>
        </Breadcrumb>
        <h1 className="mt-5 text-h1">{title}</h1>
        {description && <p className="mt-3 max-w-3xl text-lead">{description}</p>}
        {children}
      </div>
    </section>
  );
}
