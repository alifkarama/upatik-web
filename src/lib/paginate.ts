import type { Paginated } from "@/types/api";

export function paginate<T>(items: T[], page = 1, perPage = 10): Paginated<T> {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  const current = Math.min(Math.max(1, page), totalPages);
  return {
    data: items.slice((current - 1) * perPage, current * perPage),
    total: items.length,
    page: current,
    per_page: perPage,
    total_pages: totalPages,
  };
}

/** Pencarian sederhana tanpa membedakan huruf besar/kecil pada beberapa field. */
export function cocok(q: string | undefined, ...fields: (string | undefined | null)[]): boolean {
  if (!q) return true;
  const kunci = q.toLowerCase().trim();
  return fields.some((f) => f?.toLowerCase().includes(kunci));
}
