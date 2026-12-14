import { faqDummy } from "@/data/dummy/faq";
import { apiGet, getStatistik } from "@/lib/api/server";
import { USE_DUMMY } from "@/lib/config/api";
import type { Faq } from "@/types/faq";

// API: GET /faq.

export async function getFaqList(): Promise<Faq[]> {
  if (!USE_DUMMY) return apiGet<Faq[]>("/faq");
  return [...faqDummy].sort((a, b) => a.kategori.localeCompare(b.kategori) || a.urutan - b.urutan);
}

export async function getFaqCount(): Promise<number> {
  if (!USE_DUMMY) return (await getStatistik()).faq;
  return faqDummy.length;
}
