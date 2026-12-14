"use client";

import { Upload, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatUkuranFile } from "@/lib/format";

/**
 * Pilih file (MOCK). Untuk sementara file dibaca sebagai data URL di browser.
 * Fase 11: unggah ke Laravel → MinIO, lalu simpan URL yang dikembalikan.
 */
export function FileInput({
  id,
  accept,
  value,
  onChange,
  preview = false,
  maxBytes = 5 * 1024 * 1024,
}: {
  id: string;
  accept?: string;
  value: string | null;
  onChange: (url: string | null, info?: { size: number; name: string }) => void;
  preview?: boolean;
  maxBytes?: number;
}) {
  return (
    <div className="space-y-2">
      {preview && value && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="Pratinjau" className="h-24 w-auto rounded-md border object-cover" />
      )}
      {!preview && value && value !== "#" && (
        <p className="truncate text-xs text-muted-foreground">File terpilih</p>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <label
          htmlFor={id}
          className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-sm font-medium focus-within:ring-3 focus-within:ring-ring/50 hover:bg-muted"
        >
          <Upload className="size-4" aria-hidden /> Pilih file
          <input
            id={id}
            type="file"
            accept={accept}
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              if (file.size > maxBytes) {
                alert(`Ukuran file maksimal ${formatUkuranFile(maxBytes)}.`);
                e.target.value = "";
                return;
              }
              const reader = new FileReader();
              reader.onload = () =>
                onChange(String(reader.result), { size: file.size, name: file.name });
              reader.readAsDataURL(file);
            }}
          />
        </label>
        {value && (
          <Button type="button" variant="ghost" size="sm" onClick={() => onChange(null)}>
            <X data-icon="inline-start" aria-hidden /> Hapus file
          </Button>
        )}
      </div>
    </div>
  );
}
