"use client";

import { useState } from "react";
import { Save } from "lucide-react";

import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { usePersistedState } from "@/lib/admin/use-crud-store";
import type { KontenProfil, KontenProfilKey } from "@/types/konten";

const BAGIAN: { key: KontenProfilKey; judul: string; url: string }[] = [
  { key: "visi_misi", judul: "Visi dan Misi", url: "/profil#visi-misi" },
  { key: "tupoksi", judul: "Tugas Pokok dan Fungsi", url: "/profil#tupoksi" },
  { key: "maklumat_pelayanan", judul: "Maklumat Pelayanan", url: "/profil#maklumat-pelayanan" },
];

/** Edit konten profil (visi-misi, tupoksi, maklumat). Struktur organisasi diatur di Pegawai. */
export function KontenEditor({ initial }: { initial: KontenProfil }) {
  const { value, simpan } = usePersistedState<KontenProfil>("konten", initial);
  const [draft, setDraft] = useState<Partial<KontenProfil>>({});
  const [pesan, setPesan] = useState<string | null>(null);

  return (
    <>
      <AdminPageHeader
        title="Konten Profil"
        description="Visi-misi, tupoksi, dan maklumat pelayanan. Struktur organisasi diatur lewat atasan langsung di menu Pegawai."
      />
      <p role="status" aria-live="polite" className="mb-4 text-sm">
        {pesan && (
          <span className="inline-block rounded-md bg-success-soft px-3 py-2 text-success-soft-foreground">
            {pesan}
          </span>
        )}
      </p>
      <div className="space-y-6">
        {BAGIAN.map((b) => {
          const isi = draft[b.key] ?? value[b.key];
          const berubah = draft[b.key] !== undefined && draft[b.key] !== value[b.key];
          return (
            <Card key={b.key}>
              <CardHeader>
                <CardTitle>{b.judul}</CardTitle>
                <CardDescription>Tampil di {b.url}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <RichTextEditor
                  id={`konten-${b.key}`}
                  label={b.judul}
                  value={isi}
                  onChange={(html) => setDraft((d) => ({ ...d, [b.key]: html }))}
                />
                <div className="flex justify-end">
                  <Button
                    disabled={!berubah}
                    onClick={async () => {
                      try {
                        await simpan({ ...value, [b.key]: isi });
                        setDraft((d) => ({ ...d, [b.key]: undefined }));
                        setPesan(`${b.judul} disimpan.`);
                      } catch (e) {
                        setPesan(`Gagal menyimpan ${b.judul}: ${(e as Error).message}`);
                      }
                    }}
                  >
                    <Save data-icon="inline-start" aria-hidden /> Simpan {b.judul}
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </>
  );
}
