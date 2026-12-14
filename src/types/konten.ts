// Konten profil yang diedit di /admin/konten (visi-misi, tupoksi, maklumat).
// Disimpan sebagai key-value; nilai berupa HTML.

export type KontenProfilKey = "visi_misi" | "tupoksi" | "maklumat_pelayanan";

export type KontenProfil = Record<KontenProfilKey, string>;
