"use client";

import { useEffect, useRef } from "react";
import {
  Bold,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  ListOrdered,
  Quote,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { apiFetch } from "@/lib/api/client";
import { USE_DUMMY } from "@/lib/config/api";
import { cn } from "@/lib/utils";

type Aksi = "bold" | "italic" | "h2" | "h3" | "ul" | "ol" | "quote" | "link" | "image";

const PERINTAH: Record<Exclude<Aksi, "link" | "image">, [string, string?]> = {
  bold: ["bold"],
  italic: ["italic"],
  h2: ["formatBlock", "<h2>"],
  h3: ["formatBlock", "<h3>"],
  ul: ["insertUnorderedList"],
  ol: ["insertOrderedList"],
  quote: ["formatBlock", "<blockquote>"],
};

const ALAT: { icon: LucideIcon; label: string; aksi: Aksi }[] = [
  { icon: Bold, label: "Tebal", aksi: "bold" },
  { icon: Italic, label: "Miring", aksi: "italic" },
  { icon: Heading2, label: "Subjudul", aksi: "h2" },
  { icon: Heading3, label: "Subjudul kecil", aksi: "h3" },
  { icon: List, label: "Daftar berpoin", aksi: "ul" },
  { icon: ListOrdered, label: "Daftar bernomor", aksi: "ol" },
  { icon: Quote, label: "Kutipan", aksi: "quote" },
  { icon: Link2, label: "Tautan", aksi: "link" },
  { icon: ImagePlus, label: "Sisipkan gambar", aksi: "image" },
];

/**
 * Editor rich text sederhana tanpa dependency (contentEditable).
 * Cukup untuk fase dummy; dapat diganti editor yang lebih lengkap (mis. Tiptap) tanpa
 * mengubah bentuk data, karena nilainya tetap HTML.
 */
export function RichTextEditor({
  id,
  value,
  onChange,
  label,
  invalid,
}: {
  id: string;
  value: string;
  onChange: (html: string) => void;
  label: string;
  invalid?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // Sinkronkan isi hanya bila nilai dari luar berbeda (mis. buka item lain), agar kursor tidak lompat.
  useEffect(() => {
    if (ref.current && ref.current.innerHTML !== value) ref.current.innerHTML = value;
  }, [value]);

  const exec = (cmd: string, arg?: string) => {
    ref.current?.focus();
    document.execCommand(cmd, false, arg);
    onChange(ref.current?.innerHTML ?? "");
  };

  const jalankan = (aksi: Aksi) => {
    if (aksi === "link") {
      const url = prompt("Alamat tautan (https://…)");
      if (url) exec("createLink", url);
    } else if (aksi === "image") {
      fileRef.current?.click();
    } else {
      const [cmd, arg] = PERINTAH[aksi];
      exec(cmd, arg);
    }
  };

  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-input focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50",
        invalid && "border-destructive",
      )}
    >
      <div
        role="toolbar"
        aria-label={`Format ${label}`}
        className="flex flex-wrap gap-0.5 border-b bg-muted/50 p-1"
      >
        {ALAT.map(({ icon: Icon, label: l, aksi }) => (
          <Button
            key={l}
            type="button"
            variant="ghost"
            size="icon-sm"
            title={l}
            aria-label={l}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => jalankan(aksi)}
          >
            <Icon />
          </Button>
        ))}
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            e.target.value = "";
            if (!USE_DUMMY) {
              // Mode API: unggah ke Laravel (POST /admin/upload), sisipkan URL publiknya.
              const fd = new FormData();
              fd.append("file", file);
              apiFetch<{ data: { url: string } }>("/admin/upload", { method: "POST", body: fd })
                .then((r) => exec("insertImage", r.data.url))
                .catch((err: Error) => alert(`Gagal mengunggah gambar: ${err.message}`));
              return;
            }
            const reader = new FileReader();
            reader.onload = () => exec("insertImage", String(reader.result));
            reader.readAsDataURL(file);
          }}
        />
      </div>
      <div
        id={id}
        ref={ref}
        role="textbox"
        aria-multiline="true"
        aria-label={label}
        aria-invalid={invalid || undefined}
        contentEditable
        suppressContentEditableWarning
        onInput={(e) => onChange(e.currentTarget.innerHTML)}
        className="rich-text min-h-56 max-w-none p-3 text-sm outline-none"
      />
    </div>
  );
}
