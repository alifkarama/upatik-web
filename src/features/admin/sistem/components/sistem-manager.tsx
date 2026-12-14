"use client";

import { Check } from "lucide-react";

import { Checkbox, FormField, ariaField, selectClass } from "@/components/admin/form-field";
import { FileInput } from "@/components/admin/file-input";
import {
  ResourceManager,
  cekSlug,
  wajib,
  type FormProps,
} from "@/components/admin/resource-manager";
import { SlugField, slugIkutJudul } from "@/components/admin/slug-field";
import { StatusKelolaBadge } from "@/components/common/status-kelola-badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SistemLogo } from "@/features/public/sistem/components/sistem-logo";
import { useCrudStore } from "@/lib/admin/use-crud-store";
import { LABEL_KATEGORI_SISTEM } from "@/lib/config/label";
import { STATUS_KELOLA } from "@/lib/config/status-kelola";
import type { Pegawai } from "@/types/pegawai";
import type { KategoriSistem, Sistem, StatusKelola } from "@/types/sistem";

type Draft = Omit<Sistem, "id">;

export function SistemManager({ initial, pegawai }: { initial: Sistem[]; pegawai: Pegawai[] }) {
  const store = useCrudStore<Sistem>("sistem", initial);
  const pegawaiStore = useCrudStore<Pegawai>("pegawai", pegawai);
  const namaPic = (id: number | null) => pegawaiStore.items.find((p) => p.id === id)?.nama;

  const renderForm = ({ value, set, errors }: FormProps<Draft>) => (
    <div className="grid gap-4 sm:grid-cols-2">
      <FormField
        id="nama"
        label="Nama sistem"
        error={errors.nama}
        required
        className="sm:col-span-2"
      >
        <Input
          {...ariaField("nama", errors.nama)}
          value={value.nama}
          onChange={(e) => {
            set("slug", slugIkutJudul(value.nama, value.slug, e.target.value));
            set("nama", e.target.value);
          }}
        />
      </FormField>
      <div className="sm:col-span-2">
        <SlugField
          slug={value.slug}
          sumber={value.nama}
          onChange={(s) => set("slug", s)}
          error={errors.slug}
          prefix="/sistem"
        />
      </div>
      <FormField
        id="deskripsi"
        label="Deskripsi"
        error={errors.deskripsi}
        required
        className="sm:col-span-2"
      >
        <Textarea
          {...ariaField("deskripsi", errors.deskripsi)}
          rows={3}
          value={value.deskripsi}
          onChange={(e) => set("deskripsi", e.target.value)}
        />
      </FormField>
      <FormField id="kategori" label="Kategori" required>
        <select
          id="kategori"
          className={selectClass}
          value={value.kategori}
          onChange={(e) => set("kategori", e.target.value as KategoriSistem)}
        >
          {(Object.keys(LABEL_KATEGORI_SISTEM) as KategoriSistem[]).map((k) => (
            <option key={k} value={k}>
              {LABEL_KATEGORI_SISTEM[k]}
            </option>
          ))}
        </select>
      </FormField>
      <FormField
        id="status_kelola"
        label="Status kelola"
        hint={STATUS_KELOLA[value.status_kelola].deskripsi}
        required
      >
        <select
          {...ariaField("status_kelola", undefined, STATUS_KELOLA[value.status_kelola].deskripsi)}
          className={selectClass}
          value={value.status_kelola}
          onChange={(e) => set("status_kelola", e.target.value as StatusKelola)}
        >
          {(Object.keys(STATUS_KELOLA) as StatusKelola[]).map((k) => (
            <option key={k} value={k}>
              {STATUS_KELOLA[k].label}
            </option>
          ))}
        </select>
      </FormField>
      <FormField id="pic_id" label="PIC (opsional)">
        <select
          id="pic_id"
          className={selectClass}
          value={value.pic_id ?? ""}
          onChange={(e) => set("pic_id", e.target.value ? Number(e.target.value) : null)}
        >
          <option value="">Tidak ada</option>
          {pegawaiStore.items.map((p) => (
            <option key={p.id} value={p.id}>
              {p.nama}
            </option>
          ))}
        </select>
      </FormField>
      <FormField
        id="url_akses"
        label="URL akses"
        hint="Kosongkan bila tidak ada akses publik."
        error={errors.url_akses}
      >
        <Input
          {...ariaField("url_akses", errors.url_akses, "Kosongkan bila tidak ada akses publik.")}
          type="url"
          placeholder="https://"
          value={value.url_akses}
          onChange={(e) => set("url_akses", e.target.value)}
        />
      </FormField>
      <FormField id="urutan" label="Urutan">
        <Input
          id="urutan"
          type="number"
          min={1}
          value={value.urutan}
          onChange={(e) => set("urutan", Number(e.target.value))}
        />
      </FormField>
      <FormField id="logo" label="Logo" hint="PNG/SVG, maks. 1 MB.">
        <FileInput
          id="logo"
          accept="image/*"
          preview
          maxBytes={1024 * 1024}
          value={value.logo}
          onChange={(url) => set("logo", url)}
        />
      </FormField>
      <div className="sm:col-span-2">
        <Checkbox
          id="tampil_di_beranda"
          checked={value.tampil_di_beranda}
          onChange={(v) => set("tampil_di_beranda", v)}
          label="Tampilkan di Akses Cepat beranda"
        />
      </div>
    </div>
  );

  return (
    <ResourceManager<Sistem>
      title="Sistem"
      description="Katalog sistem informasi kampus, termasuk software berlisensi dan Akses Cepat beranda."
      namaItem="sistem"
      memuat={store.memuat}
      galatMuat={store.galat}
      items={[...store.items].sort((a, b) => a.urutan - b.urutan)}
      teksCari={(s) => `${s.nama} ${LABEL_KATEGORI_SISTEM[s.kategori]}`}
      labelItem={(s) => s.nama}
      kolom={[
        {
          header: "Sistem",
          cell: (s) => (
            <div className="flex items-center gap-3">
              <SistemLogo sistem={s} className="size-9" />
              <div>
                <p className="font-medium">{s.nama}</p>
                <p className="text-xs text-muted-foreground">{LABEL_KATEGORI_SISTEM[s.kategori]}</p>
              </div>
            </div>
          ),
        },
        { header: "Status kelola", cell: (s) => <StatusKelolaBadge status={s.status_kelola} /> },
        { header: "PIC", cell: (s) => namaPic(s.pic_id) ?? "—", className: "hidden lg:table-cell" },
        {
          header: "Beranda",
          cell: (s) =>
            s.tampil_di_beranda ? (
              <Check className="size-4 text-success" aria-label="Tampil di beranda" />
            ) : (
              <span className="sr-only">Tidak</span>
            ),
          className: "hidden sm:table-cell",
        },
      ]}
      kosong={() => ({
        slug: "",
        nama: "",
        deskripsi: "",
        kategori: "akademik",
        status_kelola: "dikelola_upatik",
        pic_id: null,
        url_akses: "",
        tampil_di_beranda: false,
        logo: null,
        urutan: store.items.length + 1,
        updated_at: "",
      })}
      validasi={(v, items, id) => {
        const err = wajib<Draft>(v, ["nama", "deskripsi"], {
          nama: "Nama",
          deskripsi: "Deskripsi",
        });
        const slug = cekSlug(v.slug, items, id);
        if (slug) err.slug = slug;
        if (v.url_akses && !/^https?:\/\/\S+$/.test(v.url_akses))
          err.url_akses = "URL harus diawali http:// atau https://";
        return err;
      }}
      sebelumSimpan={(v) => ({ ...v, updated_at: new Date().toISOString().slice(0, 10) })}
      renderForm={renderForm}
      onCreate={store.create}
      onUpdate={store.update}
      onRemove={store.remove}
    />
  );
}
