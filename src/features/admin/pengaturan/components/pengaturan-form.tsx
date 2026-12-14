"use client";

import { useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { FormField, ariaField } from "@/components/admin/form-field";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { usePersistedState } from "@/lib/admin/use-crud-store";
import type { SiteSetting } from "@/types/site-setting";

export function PengaturanForm({ initial }: { initial: SiteSetting }) {
  const { value, simpan } = usePersistedState<SiteSetting>("pengaturan", initial);
  const [draft, setDraft] = useState<SiteSetting | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof SiteSetting, string>>>({});
  const [pesan, setPesan] = useState<string | null>(null);
  const v = draft ?? value;
  const set = <K extends keyof SiteSetting>(k: K, val: SiteSetting[K]) =>
    setDraft({ ...v, [k]: val });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err: typeof errors = {};
    if (!v.nama_situs.trim()) err.nama_situs = "Nama situs wajib diisi.";
    if (!v.email.trim()) err.email = "Email wajib diisi.";
    else if (!/^\S+@\S+\.\S+$/.test(v.email)) err.email = "Format email tidak valid.";
    if (v.whatsapp && !/^\d{8,15}$/.test(v.whatsapp))
      err.whatsapp = "Hanya angka, format internasional (mis. 62812…).";
    setErrors(err);
    if (Object.keys(err).length) return;
    try {
      await simpan({ ...v, media_sosial_lain: v.media_sosial_lain.filter((s) => s.nama && s.url) });
      setDraft(null);
      setPesan("Pengaturan disimpan.");
    } catch (galat) {
      const e = galat as { message: string; errors?: Record<string, string[]> };
      const fieldErr = Object.fromEntries(
        Object.entries(e.errors ?? {}).map(([k, m]) => [k.split(".")[0], m[0]]),
      );
      setErrors(fieldErr as typeof errors);
      setPesan(`Gagal menyimpan: ${e.message}`);
    }
  };

  return (
    <form onSubmit={submit} noValidate>
      <AdminPageHeader
        title="Pengaturan"
        description="Identitas, kontak, jam layanan, dan media sosial resmi yang tampil di situs."
        action={
          <Button type="submit" disabled={!draft}>
            <Save data-icon="inline-start" aria-hidden /> Simpan pengaturan
          </Button>
        }
      />
      <p role="status" aria-live="polite" className="mb-4 text-sm">
        {pesan && (
          <span className="inline-block rounded-md bg-success-soft px-3 py-2 text-success-soft-foreground">
            {pesan}
          </span>
        )}
      </p>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Identitas dan kontak</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <FormField id="nama_situs" label="Nama situs" error={errors.nama_situs} required>
              <Input
                {...ariaField("nama_situs", errors.nama_situs)}
                value={v.nama_situs}
                onChange={(e) => set("nama_situs", e.target.value)}
              />
            </FormField>
            <FormField id="alamat" label="Alamat">
              <Textarea
                id="alamat"
                rows={2}
                value={v.alamat}
                onChange={(e) => set("alamat", e.target.value)}
              />
            </FormField>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField id="email" label="Email" error={errors.email} required>
                <Input
                  {...ariaField("email", errors.email)}
                  type="email"
                  value={v.email}
                  onChange={(e) => set("email", e.target.value)}
                />
              </FormField>
              <FormField id="telepon" label="Telepon">
                <Input
                  id="telepon"
                  value={v.telepon}
                  onChange={(e) => set("telepon", e.target.value)}
                />
              </FormField>
              <FormField
                id="whatsapp"
                label="WhatsApp"
                error={errors.whatsapp}
                hint="Format internasional, mis. 6281234567890."
              >
                <Input
                  {...ariaField("whatsapp", errors.whatsapp, "hint")}
                  inputMode="numeric"
                  value={v.whatsapp}
                  onChange={(e) => set("whatsapp", e.target.value)}
                />
              </FormField>
              <FormField id="jam_kerja" label="Jam layanan">
                <Input
                  id="jam_kerja"
                  value={v.jam_kerja}
                  onChange={(e) => set("jam_kerja", e.target.value)}
                />
              </FormField>
            </div>
            <FormField
              id="maps_embed"
              label="URL embed Google Maps"
              hint="Dari Google Maps: Bagikan → Sematkan peta → salin nilai src."
            >
              <Input
                {...ariaField("maps_embed", undefined, "hint")}
                value={v.maps_embed}
                onChange={(e) => set("maps_embed", e.target.value)}
              />
            </FormField>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Media sosial resmi</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <FormField id="instagram_url" label="Instagram">
              <Input
                id="instagram_url"
                type="url"
                placeholder="https://instagram.com/…"
                value={v.instagram_url}
                onChange={(e) => set("instagram_url", e.target.value)}
              />
            </FormField>
            <fieldset className="space-y-3">
              <legend className="text-sm font-medium">Media sosial lain</legend>
              {v.media_sosial_lain.map((s, i) => (
                <div key={i} className="flex gap-2">
                  <Input
                    aria-label={`Nama media sosial ${i + 1}`}
                    placeholder="Nama (mis. YouTube)"
                    value={s.nama}
                    className="w-36"
                    onChange={(e) =>
                      set(
                        "media_sosial_lain",
                        v.media_sosial_lain.map((m, j) =>
                          j === i ? { ...m, nama: e.target.value } : m,
                        ),
                      )
                    }
                  />
                  <Input
                    aria-label={`URL media sosial ${i + 1}`}
                    placeholder="https://"
                    type="url"
                    value={s.url}
                    onChange={(e) =>
                      set(
                        "media_sosial_lain",
                        v.media_sosial_lain.map((m, j) =>
                          j === i ? { ...m, url: e.target.value } : m,
                        ),
                      )
                    }
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={`Hapus media sosial ${s.nama || i + 1}`}
                    onClick={() =>
                      set(
                        "media_sosial_lain",
                        v.media_sosial_lain.filter((_, j) => j !== i),
                      )
                    }
                  >
                    <Trash2 />
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  set("media_sosial_lain", [...v.media_sosial_lain, { nama: "", url: "" }])
                }
              >
                <Plus data-icon="inline-start" aria-hidden /> Tambah media sosial
              </Button>
            </fieldset>
          </CardContent>
        </Card>
      </div>
    </form>
  );
}
