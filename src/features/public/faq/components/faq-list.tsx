"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { EmptyState } from "@/components/common/empty-state";
import type { Faq } from "@/types/faq";

/** FAQ per kategori dalam bentuk accordion. */
export function FaqList({ items }: { items: Faq[] }) {
  if (items.length === 0) return <EmptyState title="Belum ada FAQ" />;
  const kategori = [...new Set(items.map((f) => f.kategori))];
  return (
    <div className="space-y-10">
      {kategori.map((k) => (
        <section key={k} aria-labelledby={`faq-${k}`}>
          <h2 id={`faq-${k}`} className="text-h3">
            {k}
          </h2>
          <Accordion className="mt-4 rounded-xl border bg-card px-4">
            {items
              .filter((f) => f.kategori === k)
              .map((f) => (
                <AccordionItem key={f.id} value={f.id}>
                  <AccordionTrigger className="text-base">{f.pertanyaan}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{f.jawaban}</AccordionContent>
                </AccordionItem>
              ))}
          </Accordion>
        </section>
      ))}
    </div>
  );
}
