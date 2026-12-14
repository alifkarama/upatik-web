"use client";

import { Input } from "@/components/ui/input";
import { slugify } from "@/lib/format";

import { FormField, ariaField } from "./form-field";

/**
 * Field slug: otomatis mengikuti judul/nama selama belum diubah manual (aturan rancangan:
 * slug dibuat otomatis dari judul dan dapat diedit).
 */
export function SlugField({
  id = "slug",
  slug,
  sumber,
  onChange,
  error,
  prefix,
}: {
  id?: string;
  slug: string;
  sumber: string;
  onChange: (slug: string) => void;
  error?: string;
  prefix: string;
}) {
  const hint = `URL: ${prefix}/${slug || "…"}`;
  return (
    <FormField id={id} label="Slug" hint={hint} error={error} required>
      <div className="flex gap-2">
        <Input
          {...ariaField(id, error, hint)}
          value={slug}
          onChange={(e) => onChange(e.target.value)}
          className="font-mono text-xs"
        />
        <button
          type="button"
          className="shrink-0 rounded-lg border px-2.5 text-xs font-medium hover:bg-muted"
          onClick={() => onChange(slugify(sumber))}
        >
          Buat dari judul
        </button>
      </div>
    </FormField>
  );
}

/** Saat judul berubah: perbarui slug juga bila slug masih sama dengan slug lama dari judul. */
export function slugIkutJudul(judulLama: string, slugLama: string, judulBaru: string) {
  return slugLama === "" || slugLama === slugify(judulLama) ? slugify(judulBaru) : slugLama;
}
