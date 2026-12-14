import type { Metadata } from "next";

import { KontenEditor } from "@/features/admin/konten/components/konten-editor";
import { getKontenProfil } from "@/services/konten";

export const metadata: Metadata = { title: "Konten Profil" };

export default async function KontenPage() {
  return <KontenEditor initial={await getKontenProfil()} />;
}
