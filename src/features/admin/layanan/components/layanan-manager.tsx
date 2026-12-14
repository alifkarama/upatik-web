"use client";

import { FormField, ariaField } from "@/components/admin/form-field";
import {
  ResourceManager,
  cekSlug,
  wajib,
  type FormProps,
} from "@/components/admin/resource-manager";
import { SlugField, slugIkutJudul } from "@/components/admin/slug-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useCrudStore } from "@/lib/admin/use-crud-store";
import type { Layanan } from "@/types/layanan";

type Draft = Omit<Layanan, "id">;

export function LayananManager({ initial }: { initial: Layanan[] }) {
  const store = useCrudStore<Layanan>("layanan", initial);

  const renderForm = ({ value, set, errors }: FormProps<Draft>) => (
    <div className="grid gap-4">
      <FormField id="nama" label="Nama layanan" error={errors.nama} required>
        <Input
          {...ariaField("nama", errors.nama)}
          value={value.nama}
          onChange={(e) => {
            set("slug", slugIkutJudul(value.nama, value.slug, e.target.value));
            set("nama", e.target.value);
          }}
        />
      </FormField>
      <SlugField
        slug={value.slug}
        sumber={value.nama}
        onChange={(s) => set("slug", s)}
        error={errors.slug}
        prefix="/layanan#"
      />
      <FormField id="deskripsi" label="Deskripsi" error={errors.deskripsi} required>
        <Textarea
          {...ariaField("deskripsi", errors.deskripsi)}
          rows={4}
          value={value.deskripsi}
          onChange={(e) => set("deskripsi", e.target.value)}
        />
      </FormField>
    </div>
  );

  return (
    <ResourceManager<Layanan>
      title="Layanan"
      description="Deskripsi layanan UPA TIK. Murni informatif, tanpa form permohonan."
      namaItem="layanan"
      items={store.items}
      memuat={store.memuat}
      galatMuat={store.galat}
      teksCari={(l) => `${l.nama} ${l.deskripsi}`}
      labelItem={(l) => l.nama}
      kolom={[
        { header: "Nama", cell: (l) => <span className="font-medium">{l.nama}</span> },
        {
          header: "Deskripsi",
          cell: (l) => <span className="line-clamp-2 text-muted-foreground">{l.deskripsi}</span>,
          className: "hidden md:table-cell",
        },
      ]}
      kosong={() => ({ slug: "", nama: "", deskripsi: "" })}
      validasi={(v, items, id) => {
        const err = wajib<Draft>(v, ["nama", "deskripsi"], {
          nama: "Nama",
          deskripsi: "Deskripsi",
        });
        const slug = cekSlug(v.slug, items, id);
        if (slug) err.slug = slug;
        return err;
      }}
      lebarDialog="sm:max-w-lg"
      renderForm={renderForm}
      onCreate={store.create}
      onUpdate={store.update}
      onRemove={store.remove}
    />
  );
}
