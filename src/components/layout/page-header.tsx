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
    <section className="relative border-b bg-secondary/60">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid grid-fade" />
      <div className="relative container-page py-10 md:py-14">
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
        <h1 className="mt-4 text-h1">{title}</h1>
        {description && <p className="mt-3 max-w-3xl text-lead">{description}</p>}
        {children}
      </div>
    </section>
  );
}
