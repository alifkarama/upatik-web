import { faqDummy } from "@/data/dummy/faq";
import type { Faq } from "@/types/faq";

// TODO Fase 11: ganti dengan GET /api/faq.

export async function getFaqList(): Promise<Faq[]> {
  return [...faqDummy].sort((a, b) => a.kategori.localeCompare(b.kategori) || a.urutan - b.urutan);
}

export async function getFaqCount(): Promise<number> {
  return faqDummy.length;
}
