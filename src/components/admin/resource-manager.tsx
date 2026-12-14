"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Pencil, Plus, Search, Trash2 } from "lucide-react";

import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

import { AdminPageHeader } from "./admin-page-header";
import { ConfirmDialog } from "./confirm-dialog";

export interface Kolom<T> {
  header: string;
  cell: (item: T) => React.ReactNode;
  className?: string;
}

export type Errors<T> = Partial<Record<keyof T, string>>;

export interface FormProps<T> {
  value: T;
  set: <K extends keyof T>(key: K, v: T[K]) => void;
  errors: Errors<T>;
  /** id item yang sedang diubah; undefined saat menambah. */
  id?: number;
}

/**
 * CRUD seragam untuk panel admin (aturan rancangan): daftar dengan pencarian dan paginasi,
 * form tambah/ubah dalam dialog, hapus selalu dengan konfirmasi.
 */
export function ResourceManager<T extends { id: number }>({
  title,
  description,
  namaItem,
  items,
  kolom,
  teksCari,
  kosong,
  validasi,
  renderForm,
  onCreate,
  onUpdate,
  onRemove,
  labelItem,
  sebelumSimpan,
  perPage = 10,
  aksiTambahan,
  lebarDialog = "sm:max-w-2xl",
}: {
  title: string;
  description?: string;
  /** Nama tunggal item, mis. "pegawai". */
  namaItem: string;
  items: T[];
  kolom: Kolom<T>[];
  teksCari: (item: T) => string;
  kosong: () => Omit<T, "id">;
  validasi: (value: Omit<T, "id">, items: T[], id?: number) => Errors<T>;
  /** Fungsi render form (bukan komponen, agar input tidak kehilangan fokus saat mengetik). */
  renderForm: (props: FormProps<Omit<T, "id">>) => React.ReactNode;
  onCreate: (value: Omit<T, "id">) => void;
  onUpdate: (id: number, value: Omit<T, "id">) => void;
  /** Kembalikan false untuk membatalkan penghapusan. */
  onRemove: (id: number) => void | boolean;
  labelItem: (item: T) => string;
  /** Ubah nilai sebelum disimpan (mis. isi updated_at). */
  sebelumSimpan?: (value: Omit<T, "id">) => Omit<T, "id">;
  perPage?: number;
  aksiTambahan?: React.ReactNode;
  lebarDialog?: string;
}) {
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [dialog, setDialog] = useState<{ id?: number; value: Omit<T, "id"> } | null>(null);
  const [errors, setErrors] = useState<Errors<T>>({});
  const [hapus, setHapus] = useState<T | null>(null);
  const [pesan, setPesan] = useState<string | null>(null);

  const terfilter = useMemo(() => {
    const kunci = q.toLowerCase().trim();
    return kunci ? items.filter((i) => teksCari(i).toLowerCase().includes(kunci)) : items;
  }, [items, q, teksCari]);

  const totalPages = Math.max(1, Math.ceil(terfilter.length / perPage));
  const current = Math.min(page, totalPages);
  const halaman = terfilter.slice((current - 1) * perPage, current * perPage);

  const bukaTambah = () => {
    setErrors({});
    setDialog({ value: kosong() });
  };
  const bukaUbah = (item: T) => {
    setErrors({});
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { id, ...rest } = item;
    setDialog({ id: item.id, value: rest });
  };

  const simpan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dialog) return;
    const err = validasi(dialog.value, items, dialog.id);
    setErrors(err);
    if (Object.keys(err).length > 0) return;
    const value = sebelumSimpan ? sebelumSimpan(dialog.value) : dialog.value;
    if (dialog.id != null) {
      onUpdate(dialog.id, value);
      setPesan(`Perubahan ${namaItem} disimpan.`);
    } else {
      onCreate(value);
      setPesan(`${kapital(namaItem)} baru ditambahkan.`);
    }
    setDialog(null);
  };

  const set = <K extends keyof Omit<T, "id">>(key: K, v: Omit<T, "id">[K]) => {
    setDialog((d) => (d ? { ...d, value: { ...d.value, [key]: v } } : d));
    // Hapus pesan galat field ini begitu diisi ulang.
    setErrors((e) => (e[key as keyof T] ? { ...e, [key]: undefined } : e));
  };

  return (
    <>
      <AdminPageHeader
        title={title}
        description={description}
        action={
          <div className="flex flex-wrap gap-2">
            {aksiTambahan}
            <Button onClick={bukaTambah}>
              <Plus data-icon="inline-start" aria-hidden /> Tambah {namaItem}
            </Button>
          </div>
        }
      />

      <p role="status" aria-live="polite" className={cn("mb-4 text-sm", !pesan && "sr-only")}>
        {pesan && (
          <span className="inline-block rounded-md bg-success-soft px-3 py-2 text-success-soft-foreground">
            {pesan}
          </span>
        )}
      </p>

      <div className="rounded-xl border bg-card">
        <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <label htmlFor="cari-admin" className="sr-only">
              Cari {namaItem}
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              id="cari-admin"
              type="search"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setPage(1);
              }}
              placeholder={`Cari ${namaItem}…`}
              className="pl-8"
            />
          </div>
          <p className="text-sm text-muted-foreground">{terfilter.length} data</p>
        </div>

        {halaman.length === 0 ? (
          <EmptyState
            className="m-4"
            title={q ? "Tidak ada hasil" : `Belum ada ${namaItem}`}
            description={q ? "Coba kata kunci lain." : `Klik "Tambah ${namaItem}" untuk mulai.`}
          />
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                {kolom.map((k) => (
                  <TableHead key={k.header} className={k.className}>
                    {k.header}
                  </TableHead>
                ))}
                {/* Kolom Aksi menempel di kanan agar tetap terlihat saat tabel digeser di layar sempit. */}
                <TableHead className="sticky right-0 w-24 bg-card text-right shadow-[-8px_0_8px_-8px_var(--color-border)] sm:static sm:shadow-none">
                  Aksi
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {halaman.map((item) => (
                <TableRow key={item.id}>
                  {kolom.map((k) => (
                    <TableCell key={k.header} className={cn("whitespace-normal", k.className)}>
                      {k.cell(item)}
                    </TableCell>
                  ))}
                  <TableCell className="sticky right-0 bg-card text-right shadow-[-8px_0_8px_-8px_var(--color-border)] sm:static sm:shadow-none">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        aria-label={`Ubah ${labelItem(item)}`}
                        onClick={() => bukaUbah(item)}
                      >
                        <Pencil />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                        aria-label={`Hapus ${labelItem(item)}`}
                        onClick={() => setHapus(item)}
                      >
                        <Trash2 />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t p-3 text-sm">
            <span className="text-muted-foreground">
              Halaman {current} dari {totalPages}
            </span>
            <div className="flex gap-1">
              <Button
                variant="outline"
                size="icon-sm"
                aria-label="Halaman sebelumnya"
                disabled={current <= 1}
                onClick={() => setPage(current - 1)}
              >
                <ChevronLeft />
              </Button>
              <Button
                variant="outline"
                size="icon-sm"
                aria-label="Halaman berikutnya"
                disabled={current >= totalPages}
                onClick={() => setPage(current + 1)}
              >
                <ChevronRight />
              </Button>
            </div>
          </div>
        )}
      </div>

      <Dialog open={dialog !== null} onOpenChange={(o) => !o && setDialog(null)}>
        <DialogContent className={cn("max-h-[90svh] overflow-y-auto", lebarDialog)}>
          {dialog && (
            <form onSubmit={simpan} noValidate className="grid gap-4">
              <DialogHeader>
                <DialogTitle>
                  {dialog.id != null ? `Ubah ${namaItem}` : `Tambah ${namaItem}`}
                </DialogTitle>
                <DialogDescription>Kolom bertanda * wajib diisi.</DialogDescription>
              </DialogHeader>
              {renderForm({ value: dialog.value, set, errors, id: dialog.id })}
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setDialog(null)}>
                  Batal
                </Button>
                <Button type="submit">Simpan</Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={hapus !== null}
        onOpenChange={(o) => !o && setHapus(null)}
        title={`Hapus ${namaItem}?`}
        description={
          hapus ? `"${labelItem(hapus)}" akan dihapus. Tindakan ini tidak dapat dibatalkan.` : ""
        }
        onConfirm={() => {
          if (hapus && onRemove(hapus.id) !== false) {
            setPesan(`${kapital(namaItem)} "${labelItem(hapus)}" dihapus.`);
          }
        }}
      />
    </>
  );
}

function kapital(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Validasi umum: field wajib tidak boleh kosong. */
export function wajib<T>(
  value: T,
  fields: (keyof T)[],
  label: Partial<Record<keyof T, string>> = {},
) {
  const err: Partial<Record<keyof T, string>> = {};
  for (const f of fields) {
    const v = value[f];
    if (v === null || v === undefined || (typeof v === "string" && v.trim() === "")) {
      err[f] = `${label[f] ?? "Kolom ini"} wajib diisi.`;
    }
  }
  return err;
}

/** Validasi slug: format dan keunikan. */
export function cekSlug<T extends { id: number; slug: string }>(
  slug: string,
  items: T[],
  id?: number,
): string | undefined {
  if (!slug.trim()) return "Slug wajib diisi.";
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
    return "Gunakan huruf kecil, angka, dan tanda hubung.";
  if (items.some((i) => i.slug === slug && i.id !== id)) return "Slug sudah dipakai.";
  return undefined;
}
