import { sanitizeHtml } from "@/lib/sanitize-html";
import { cn } from "@/lib/utils";

/**
 * Menampilkan konten HTML dari editor rich text admin. HTML disanitasi (allowlist) sebelum
 * dirender karena API menyimpannya apa adanya.
 */
export function RichText({ html, className }: { html: string; className?: string }) {
  return (
    <div
      className={cn("rich-text", className)}
      dangerouslySetInnerHTML={{ __html: sanitizeHtml(html) }}
    />
  );
}
