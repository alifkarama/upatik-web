"use client";

import { FileInput } from "@/components/admin/file-input";
import { FormField, ariaField, selectClass } from "@/components/admin/form-field";
import { ResourceManager, wajib, type FormProps } from "@/components/admin/resource-manager";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useCrudStore } from "@/lib/admin/use-crud-store";
import { LABEL_KATEGORI_DOWNLOAD } from "@/lib/config/label";
import { formatTanggal, formatUkuranFile } from "@/lib/format";
import type { Download, KategoriDownload } from "@/types/download";

type Draft = Omit<Download, "id">;

export function DownloadManager({ initial }: { initial: Download[] }) {
  const store = useCrudStore<Download>("download", initial);

  const renderForm = ({ value, set, errors }: FormProps<Draft>) => (
    <div className="grid gap-4">
      <FormField id="judul" label="Judul dokumen" error={errors.judul} required>
        <Input
          {...ariaField("judul", errors.judul)}
          value={value.judul}
          onChange={(e) => set("judul", e.target.value)}
        />
      </FormField>
      <FormField id="kategori" label="Kategori" required>
        <select
          id="kategori"
          className={selectClass}
          value={value.kategori}
          onChange={(e) => set("kategori", e.target.value as KategoriDownload)}
        >
          {(Object.keys(LABEL_KATEGORI_DOWNLOAD) as KategoriDownload[]).map((k) => (
            <option key={k} value={k}>
              {LABEL_KATEGORI_DOWNLOAD[k]}
            </option>
          ))}
        </select>
      </FormField>
      <FormField
        id="file_url"
        label="File"
        hint={
          value.file_size
            ? `Ukuran: ${formatUkuranFile(value.file_size)}. PDF/DOCX/XLSX/PPTX, maks. 10 MB.`
            : "PDF/DOCX/XLSX/PPTX, maks. 10 MB."
        }
        error={errors.file_url}
        required
      >
        <FileInput
          id="file_url"
          accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
          maxBytes={10 * 1024 * 1024}
          value={value.file_url || null}
          onChange={(url, info) => {
            set("file_url", url ?? "");
            set("file_size", info?.size ?? 0);
          }}
        />
      </FormField>
    </div>
  );

  return (
    <ResourceManager<Download>
      title="Download"
      description="Formulir, panduan, template, dan dokumen kebijakan TIK."
      namaItem="dokumen"
      memuat={store.memuat}
      galatMuat={store.galat}
      items={[...store.items].sort((a, b) => b.updated_at.localeCompare(a.updated_at))}
      teksCari={(d) => `${d.judul} ${LABEL_KATEGORI_DOWNLOAD[d.kategori]}`}
      labelItem={(d) => d.judul}
      lebarDialog="sm:max-w-lg"
      kolom={[
        { header: "Judul", cell: (d) => <span className="font-medium">{d.judul}</span> },
        {
          header: "Kategori",
          cell: (d) => <Badge variant="outline">{LABEL_KATEGORI_DOWNLOAD[d.kategori]}</Badge>,
          className: "hidden sm:table-cell",
        },
        {
          header: "Ukuran",
          cell: (d) => formatUkuranFile(d.file_size),
          className: "hidden md:table-cell whitespace-nowrap",
        },
        {
          header: "Diperbarui",
          cell: (d) => formatTanggal(d.updated_at),
          className: "hidden lg:table-cell whitespace-nowrap",
        },
      ]}
      kosong={() => ({
        judul: "",
        kategori: "formulir",
        file_url: "",
        file_size: 0,
        updated_at: "",
      })}
      validasi={(v) => wajib<Draft>(v, ["judul", "file_url"], { judul: "Judul", file_url: "File" })}
      sebelumSimpan={(v) => ({ ...v, updated_at: new Date().toISOString().slice(0, 10) })}
      renderForm={renderForm}
      onCreate={store.create}
      onUpdate={store.update}
      onRemove={store.remove}
    />
  );
}
