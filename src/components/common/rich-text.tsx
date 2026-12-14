import { cn } from "@/lib/utils";

/**
 * Menampilkan konten HTML dari editor rich text admin.
 * Catatan keamanan: konten hanya berasal dari admin. Saat integrasi Laravel (Fase 11),
 * HTML wajib disanitasi di server sebelum disimpan.
 */
export function RichText({ html, className }: { html: string; className?: string }) {
  return <div className={cn("rich-text", className)} dangerouslySetInnerHTML={{ __html: html }} />;
}
