"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

/** Navigasi bagian halaman Profil: menempel di bawah header, menandai bagian yang sedang dibaca. */
export function ProfilSectionNav({
  sections,
}: {
  sections: readonly { id: string; label: string }[];
}) {
  const [aktif, setAktif] = useState<string>(sections[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const terlihat = entries.filter((e) => e.isIntersecting);
        if (terlihat.length > 0) setAktif(terlihat[0].target.id);
      },
      // Bagian dianggap aktif saat berada di pita atas layar (di bawah header + nav ini).
      { rootMargin: "-140px 0px -60% 0px" },
    );
    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav
      aria-label="Bagian halaman profil"
      className="sticky top-18 z-40 border-b bg-background/90 backdrop-blur-lg supports-backdrop-filter:bg-background/75"
    >
      <ul className="container-page flex gap-1 overflow-x-auto py-2.5">
        {sections.map((s) => (
          <li key={s.id} className="shrink-0">
            <a
              href={`#${s.id}`}
              aria-current={aktif === s.id ? "location" : undefined}
              className={cn(
                "block rounded-full px-4 py-1.5 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                aktif === s.id
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground/75 hover:bg-secondary hover:text-secondary-foreground",
              )}
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
