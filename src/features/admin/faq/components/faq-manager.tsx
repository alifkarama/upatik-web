"use client";

import { FormField, ariaField } from "@/components/admin/form-field";
import { ResourceManager, wajib, type FormProps } from "@/components/admin/resource-manager";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useCrudStore } from "@/lib/admin/use-crud-store";
import type { Faq } from "@/types/faq";

type Draft = Omit<Faq, "id">;

export function FaqManager({ initial }: { initial: Faq[] }) {
  const store = useCrudStore<Faq>("faq", initial);
  const kategori = [...new Set(store.items.map((f) => f.kategori))];

  const renderForm = ({ value, set, errors }: FormProps<Draft>) => (
    <div className="grid gap-4 sm:grid-cols-[1fr_8rem]">
      <FormField
        id="pertanyaan"
        label="Pertanyaan"
        error={errors.pertanyaan}
        required
        className="sm:col-span-2"
      >
        <Input
          {...ariaField("pertanyaan", errors.pertanyaan)}
          value={value.pertanyaan}
          onChange={(e) => set("pertanyaan", e.target.value)}
        />
      </FormField>
      <FormField
        id="jawaban"
        label="Jawaban"
        error={errors.jawaban}
        required
        className="sm:col-span-2"
      >
        <Textarea
          {...ariaField("jawaban", errors.jawaban)}
          rows={4}
          value={value.jawaban}
          onChange={(e) => set("jawaban", e.target.value)}
        />
      </FormField>
      <FormField
        id="kategori"
        label="Kategori"
        hint="Pilih yang ada atau ketik kategori baru."
        error={errors.kategori}
        required
      >
        <Input
          {...ariaField("kategori", errors.kategori, "Pilih yang ada atau ketik kategori baru.")}
          list="daftar-kategori-faq"
          value={value.kategori}
          onChange={(e) => set("kategori", e.target.value)}
        />
        <datalist id="daftar-kategori-faq">
          {kategori.map((k) => (
            <option key={k} value={k} />
          ))}
        </datalist>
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
    </div>
  );

  return (
    <ResourceManager<Faq>
      title="FAQ"
      description="Pertanyaan yang sering diajukan, dikelompokkan per kategori."
      namaItem="FAQ"
      memuat={store.memuat}
      galatMuat={store.galat}
      items={[...store.items].sort(
        (a, b) => a.kategori.localeCompare(b.kategori) || a.urutan - b.urutan,
      )}
      teksCari={(f) => `${f.pertanyaan} ${f.kategori}`}
      labelItem={(f) => f.pertanyaan}
      lebarDialog="sm:max-w-xl"
      kolom={[
        { header: "Pertanyaan", cell: (f) => <span className="font-medium">{f.pertanyaan}</span> },
        {
          header: "Kategori",
          cell: (f) => <Badge variant="outline">{f.kategori}</Badge>,
          className: "hidden sm:table-cell",
        },
        { header: "Urutan", cell: (f) => f.urutan, className: "hidden md:table-cell" },
      ]}
      kosong={() => ({ pertanyaan: "", jawaban: "", kategori: "", urutan: 1 })}
      validasi={(v) =>
        wajib<Draft>(v, ["pertanyaan", "jawaban", "kategori"], {
          pertanyaan: "Pertanyaan",
          jawaban: "Jawaban",
          kategori: "Kategori",
        })
      }
      renderForm={renderForm}
      onCreate={store.create}
      onUpdate={store.update}
      onRemove={store.remove}
    />
  );
}
