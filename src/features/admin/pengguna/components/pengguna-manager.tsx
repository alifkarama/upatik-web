"use client";

import { FormField, ariaField } from "@/components/admin/form-field";
import { ResourceManager, wajib, type FormProps } from "@/components/admin/resource-manager";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useCrudStore } from "@/lib/admin/use-crud-store";
import { useSesi } from "@/lib/admin/use-sesi";
import type { User } from "@/types/user";

type Draft = Omit<User, "id">;

export function PenggunaManager({ initial }: { initial: User[] }) {
  const store = useCrudStore<User>("pengguna", initial);
  const sesi = useSesi();

  const renderForm = ({ value, set, errors, id }: FormProps<Draft>) => (
    <div className="grid gap-4">
      <FormField id="nama" label="Nama" error={errors.nama} required>
        <Input
          {...ariaField("nama", errors.nama)}
          value={value.nama}
          onChange={(e) => set("nama", e.target.value)}
        />
      </FormField>
      <FormField id="email" label="Email" error={errors.email} required>
        <Input
          {...ariaField("email", errors.email)}
          type="email"
          value={value.email}
          onChange={(e) => set("email", e.target.value)}
        />
      </FormField>
      <FormField
        id="password"
        label={id != null ? "Kata sandi baru (opsional)" : "Kata sandi awal"}
        hint="Mode contoh: kata sandi belum disimpan. Fase 11 dikirim ke Laravel."
      >
        <Input
          {...ariaField("password", undefined, "hint")}
          type="password"
          autoComplete="new-password"
        />
      </FormField>
      <p className="text-sm text-muted-foreground">
        Peran: <Badge variant="secondary">Admin</Badge> (v1 hanya satu peran).
      </p>
    </div>
  );

  return (
    <ResourceManager<User>
      title="Pengguna"
      description="Akun admin yang dapat mengelola konten situs."
      namaItem="pengguna"
      items={store.items}
      teksCari={(u) => `${u.nama} ${u.email}`}
      labelItem={(u) => u.nama}
      lebarDialog="sm:max-w-md"
      kolom={[
        { header: "Nama", cell: (u) => <span className="font-medium">{u.nama}</span> },
        { header: "Email", cell: (u) => u.email, className: "hidden sm:table-cell" },
        {
          header: "Peran",
          cell: () => <Badge variant="secondary">Admin</Badge>,
          className: "hidden md:table-cell",
        },
      ]}
      kosong={() => ({ nama: "", email: "", role: "admin" })}
      validasi={(v, items, id) => {
        const err = wajib<Draft>(v, ["nama", "email"], { nama: "Nama", email: "Email" });
        if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) err.email = "Format email tidak valid.";
        else if (items.some((u) => u.email === v.email && u.id !== id))
          err.email = "Email sudah terdaftar.";
        return err;
      }}
      renderForm={renderForm}
      onCreate={store.create}
      onUpdate={store.update}
      onRemove={(id) => {
        if (sesi && store.items.find((u) => u.id === id)?.email === sesi.email) {
          alert("Tidak dapat menghapus akun yang sedang dipakai.");
          return false;
        }
        store.remove(id);
      }}
    />
  );
}
