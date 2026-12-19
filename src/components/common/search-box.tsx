import { Search } from "lucide-react";

import { Input } from "@/components/ui/input";

/**
 * Kotak pencarian berbasis GET (?q=). Tanpa JavaScript, sehingga juga bekerja di halaman server.
 * `hidden` dipakai untuk membawa filter lain (mis. kategori) saat mencari.
 */
export function SearchBox({
  defaultValue,
  placeholder = "Cari…",
  label = "Pencarian",
  hidden = {},
  action,
}: {
  defaultValue?: string;
  placeholder?: string;
  label?: string;
  hidden?: Record<string, string | undefined>;
  action?: string;
}) {
  return (
    <form role="search" action={action} className="relative w-full sm:max-w-sm">
      <label htmlFor="q" className="sr-only">
        {label}
      </label>
      <Search
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden
      />
      <Input
        id="q"
        name="q"
        type="search"
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="h-11 pl-9"
      />
      {Object.entries(hidden).map(([k, v]) =>
        v ? <input key={k} type="hidden" name={k} value={v} /> : null,
      )}
    </form>
  );
}
