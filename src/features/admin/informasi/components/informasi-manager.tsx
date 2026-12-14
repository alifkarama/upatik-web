"use client";

import { FileInput } from "@/components/admin/file-input";
import { FormField, ariaField, selectClass } from "@/components/admin/form-field";
import {
  ResourceManager,
  cekSlug,
  wajib,
  type FormProps,
} from "@/components/admin/resource-manager";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import { SlugField, slugIkutJudul } from "@/components/admin/slug-field";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCrudStore } from "@/lib/admin/use-crud-store";
import { LABEL_TIPE_INFORMASI } from "@/lib/config/label";
import { formatTanggal, teksPolos } from "@/lib/format";
import type { Informasi, TipeInformasi } from "@/types/informasi";

type Draft = Omit<Informasi, "id">;

export function InformasiManager({ initial }: { initial: Informasi[] }) {
  const store = useCrudStore<Informasi>("informasi", initial);

  const renderForm = ({ value, set, errors }: FormProps<Draft>) => (
    <div className="grid gap-4 sm:grid-cols-2">
      <FormField id="judul" label="Judul" error={errors.judul} required className="sm:col-span-2">
        <Input
          {...ariaField("judul", errors.judul)}
          value={value.judul}
          onChange={(e) => {
            set("slug", slugIkutJudul(value.judul, value.slug, e.target.value));
            set("judul", e.target.value);
          }}
        />
      </FormField>
      <div className="sm:col-span-2">
        <SlugField
          slug={value.slug}
          sumber={value.judul}
          onChange={(s) => set("slug", s)}
          error={errors.slug}
          prefix="/informasi"
        />
      </div>
      <FormField id="tipe" label="Tipe" required>
        <select
          id="tipe"
          className={selectClass}
          value={value.tipe}
          onChange={(e) => set("tipe", e.target.value as TipeInformasi)}
        >
          {(Object.keys(LABEL_TIPE_INFORMASI) as TipeInformasi[]).map((t) => (
            <option key={t} value={t}>
              {LABEL_TIPE_INFORMASI[t]}
            </option>
          ))}
        </select>
      </FormField>
      <FormField
        id="tanggal_publish"
        label="Tanggal publish"
        error={errors.tanggal_publish}
        required
      >
        <Input
          {...ariaField("tanggal_publish", errors.tanggal_publish)}
          type="date"
          value={value.tanggal_publish}
          onChange={(e) => set("tanggal_publish", e.target.value)}
        />
      </FormField>
      <FormField
        id="thumbnail"
        label="Thumbnail"
        hint="JPG/PNG, maks. 2 MB."
        className="sm:col-span-2"
      >
        <FileInput
          id="thumbnail"
          accept="image/*"
          preview
          maxBytes={2 * 1024 * 1024}
          value={value.thumbnail}
          onChange={(url) => set("thumbnail", url)}
        />
      </FormField>
      <div className="space-y-1.5 sm:col-span-2">
        <Label htmlFor="konten">
          Konten
          <span className="text-destructive" aria-hidden>
            *
          </span>
        </Label>
        <RichTextEditor
          id="konten"
          label="Konten"
          value={value.konten}
          onChange={(html) => set("konten", html)}
          invalid={!!errors.konten}
        />
        {errors.konten && <p className="text-xs font-medium text-destructive">{errors.konten}</p>}
      </div>
    </div>
  );

  return (
    <ResourceManager<Informasi>
      title="Informasi"
      description="Berita dan pengumuman. Foto kegiatan disisipkan langsung di konten."
      namaItem="informasi"
      memuat={store.memuat}
      galatMuat={store.galat}
      items={[...store.items].sort((a, b) => b.tanggal_publish.localeCompare(a.tanggal_publish))}
      teksCari={(i) => i.judul}
      labelItem={(i) => i.judul}
      lebarDialog="sm:max-w-3xl"
      kolom={[
        {
          header: "Judul",
          cell: (i) => (
            <div>
              <p className="font-medium">{i.judul}</p>
              <p className="line-clamp-1 text-xs text-muted-foreground">
                {teksPolos(i.konten, 90)}
              </p>
            </div>
          ),
        },
        {
          header: "Tipe",
          cell: (i) => (
            <Badge variant={i.tipe === "pengumuman" ? "highlight" : "secondary"}>
              {LABEL_TIPE_INFORMASI[i.tipe]}
            </Badge>
          ),
          className: "hidden sm:table-cell",
        },
        {
          header: "Tanggal",
          cell: (i) => formatTanggal(i.tanggal_publish),
          className: "hidden md:table-cell whitespace-nowrap",
        },
      ]}
      kosong={() => ({
        slug: "",
        judul: "",
        konten: "",
        tipe: "berita",
        thumbnail: null,
        tanggal_publish: new Date().toISOString().slice(0, 10),
      })}
      validasi={(v, items, id) => {
        const err = wajib<Draft>(v, ["judul", "tanggal_publish"], {
          judul: "Judul",
          tanggal_publish: "Tanggal",
        });
        const slug = cekSlug(v.slug, items, id);
        if (slug) err.slug = slug;
        if (!teksPolos(v.konten).trim() && !v.konten.includes("<img"))
          err.konten = "Konten wajib diisi.";
        return err;
      }}
      renderForm={renderForm}
      onCreate={store.create}
      onUpdate={store.update}
      onRemove={store.remove}
    />
  );
}
