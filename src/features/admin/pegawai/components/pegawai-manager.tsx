"use client";

import { useState } from "react";
import { Network } from "lucide-react";

import { FileInput } from "@/components/admin/file-input";
import { FormField, ariaField, selectClass } from "@/components/admin/form-field";
import {
  ResourceManager,
  cekSlug,
  wajib,
  type FormProps,
} from "@/components/admin/resource-manager";
import { SlugField, slugIkutJudul } from "@/components/admin/slug-field";
import { AvatarPegawai } from "@/components/common/avatar-pegawai";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { StrukturChart } from "@/features/public/profil/components/struktur-chart";
import { useCrudStore } from "@/lib/admin/use-crud-store";
import { USE_DUMMY } from "@/lib/config/api";
import { LABEL_KATEGORI_JABATAN } from "@/lib/config/label";
import type { KategoriJabatan, Pegawai } from "@/types/pegawai";

type Draft = Omit<Pegawai, "id">;

export function PegawaiManager({ initial }: { initial: Pegawai[] }) {
  const store = useCrudStore<Pegawai>("pegawai", initial);
  const [chart, setChart] = useState(false);

  const nama = (id: number | null) => store.items.find((p) => p.id === id)?.nama ?? "—";

  const renderForm = ({ value, set, errors, id: selfId }: FormProps<Draft>) => {
    // Atasan tidak boleh diri sendiri atau bawahannya (mencegah struktur melingkar).
    const turunan = new Set<number>();
    const cari = (id: number) =>
      store.items
        .filter((p) => p.parent_id === id)
        .forEach((c) => {
          turunan.add(c.id);
          cari(c.id);
        });
    if (selfId != null) cari(selfId);
    const opsiAtasan = store.items.filter((p) => p.id !== selfId && !turunan.has(p.id));

    return (
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          id="nama"
          label="Nama lengkap dan gelar"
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
            prefix="/profil/pegawai"
          />
        </div>
        <FormField id="jabatan" label="Jabatan" error={errors.jabatan} required>
          <Input
            {...ariaField("jabatan", errors.jabatan)}
            value={value.jabatan}
            onChange={(e) => set("jabatan", e.target.value)}
          />
        </FormField>
        <FormField id="kategori_jabatan" label="Kategori jabatan" required>
          <select
            id="kategori_jabatan"
            className={selectClass}
            value={value.kategori_jabatan}
            onChange={(e) => set("kategori_jabatan", e.target.value as KategoriJabatan)}
          >
            {(Object.keys(LABEL_KATEGORI_JABATAN) as KategoriJabatan[]).map((k) => (
              <option key={k} value={k}>
                {LABEL_KATEGORI_JABATAN[k]}
              </option>
            ))}
          </select>
        </FormField>
        <FormField
          id="parent_id"
          label="Atasan langsung"
          hint="Menentukan posisi di struktur organisasi."
        >
          <select
            {...ariaField("parent_id", undefined, "Menentukan posisi di struktur organisasi.")}
            className={selectClass}
            value={value.parent_id ?? ""}
            onChange={(e) => {
              const pid = e.target.value ? Number(e.target.value) : null;
              set("parent_id", pid);
              const atasan = store.items.find((p) => p.id === pid);
              set("level", atasan ? atasan.level + 1 : 1);
            }}
          >
            <option value="">Tidak ada (puncak struktur)</option>
            {opsiAtasan.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nama} ({p.jabatan})
              </option>
            ))}
          </select>
        </FormField>
        <FormField
          id="level"
          label="Level"
          hint="Otomatis dari atasan; 1 = puncak."
          error={errors.level}
        >
          <Input
            {...ariaField("level", errors.level, "Otomatis dari atasan; 1 = puncak.")}
            type="number"
            min={1}
            value={value.level}
            onChange={(e) => set("level", Number(e.target.value))}
          />
        </FormField>
        <FormField
          id="bidang_keahlian"
          label="Bidang keahlian"
          hint="Pisahkan dengan koma."
          className="sm:col-span-2"
        >
          <Input
            {...ariaField("bidang_keahlian", undefined, "Pisahkan dengan koma.")}
            value={value.bidang_keahlian.join(", ")}
            onChange={(e) =>
              set(
                "bidang_keahlian",
                e.target.value.split(",").map((s) => s.trimStart()),
              )
            }
          />
        </FormField>
        <FormField id="email" label="Email (opsional)" error={errors.email}>
          <Input
            {...ariaField("email", errors.email)}
            type="email"
            value={value.email}
            onChange={(e) => set("email", e.target.value)}
          />
        </FormField>
        <FormField id="no_telp" label="No. telepon (opsional)">
          <Input
            id="no_telp"
            value={value.no_telp ?? ""}
            onChange={(e) => set("no_telp", e.target.value || null)}
          />
        </FormField>
        <FormField id="urutan" label="Urutan" hint="Urutan di antara rekan satu atasan.">
          <Input
            {...ariaField("urutan", undefined, "Urutan di antara rekan satu atasan.")}
            type="number"
            min={1}
            value={value.urutan}
            onChange={(e) => set("urutan", Number(e.target.value))}
          />
        </FormField>
        <FormField id="foto" label="Foto" hint="JPG/PNG, maks. 2 MB.">
          <FileInput
            id="foto"
            accept="image/*"
            preview
            maxBytes={2 * 1024 * 1024}
            value={value.foto}
            onChange={(url) => set("foto", url)}
          />
        </FormField>
      </div>
    );
  };

  return (
    <>
      <ResourceManager<Pegawai>
        title="Pegawai"
        description="Data pegawai sekaligus pembentuk struktur organisasi lewat atasan langsung."
        namaItem="pegawai"
        memuat={store.memuat}
        galatMuat={store.galat}
        items={[...store.items].sort((a, b) => a.level - b.level || a.urutan - b.urutan)}
        teksCari={(p) => `${p.nama} ${p.jabatan}`}
        labelItem={(p) => p.nama}
        aksiTambahan={
          <Button variant="outline" onClick={() => setChart(true)}>
            <Network data-icon="inline-start" aria-hidden /> Pratinjau struktur
          </Button>
        }
        kolom={[
          {
            header: "Pegawai",
            cell: (p) => (
              <div className="flex items-center gap-3">
                <AvatarPegawai nama={p.nama} foto={p.foto} className="size-9 text-xs" />
                <div>
                  <p className="font-medium">{p.nama}</p>
                  <p className="text-xs text-muted-foreground">{p.jabatan}</p>
                </div>
              </div>
            ),
          },
          {
            header: "Kategori",
            cell: (p) => (
              <Badge variant="secondary">{LABEL_KATEGORI_JABATAN[p.kategori_jabatan]}</Badge>
            ),
            className: "hidden md:table-cell",
          },
          {
            header: "Atasan langsung",
            cell: (p) => nama(p.parent_id),
            className: "hidden lg:table-cell",
          },
          { header: "Level", cell: (p) => p.level, className: "hidden sm:table-cell" },
        ]}
        kosong={() => ({
          slug: "",
          nama: "",
          jabatan: "",
          kategori_jabatan: "staf",
          parent_id: null,
          level: 1,
          bidang_keahlian: [],
          foto: null,
          email: "",
          no_telp: null,
          urutan: 1,
        })}
        validasi={(v, items, id) => {
          const err = wajib<Draft>(v, ["nama", "jabatan"], {
            nama: "Nama",
            jabatan: "Jabatan",
          });
          const slug = cekSlug(v.slug, items, id);
          if (slug) err.slug = slug;
          if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) err.email = "Format email tidak valid.";
          if (!(v.level >= 1)) err.level = "Level minimal 1.";
          return err;
        }}
        sebelumSimpan={(v) => ({
          ...v,
          bidang_keahlian: v.bidang_keahlian.map((s) => s.trim()).filter(Boolean),
        })}
        renderForm={renderForm}
        onCreate={store.create}
        onUpdate={store.update}
        onRemove={(id) => {
          // Mode API: server menolak (422) bila pegawai masih punya bawahan.
          if (!USE_DUMMY) return store.remove(id);
          // Mode dummy: bawahan dari pegawai yang dihapus dipindah ke atasan pegawai tersebut.
          const dihapus = store.items.find((p) => p.id === id);
          store.replaceAll(
            store.items
              .filter((p) => p.id !== id)
              .map((p) =>
                p.parent_id === id
                  ? { ...p, parent_id: dihapus?.parent_id ?? null, level: Math.max(1, p.level - 1) }
                  : p,
              ),
          );
        }}
      />
      <Dialog open={chart} onOpenChange={setChart}>
        <DialogContent className="max-h-[90svh] overflow-auto sm:max-w-5xl">
          <DialogHeader>
            <DialogTitle>Pratinjau struktur organisasi</DialogTitle>
            <DialogDescription>
              Tersusun dari kolom atasan langsung setiap pegawai.
            </DialogDescription>
          </DialogHeader>
          <StrukturChart items={store.items} linkable={false} />
        </DialogContent>
      </Dialog>
    </>
  );
}
