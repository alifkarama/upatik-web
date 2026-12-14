/** Format tanggal ISO ke gaya Indonesia, mis. "8 Desember 2026". */
export function formatTanggal(iso: string): string {
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

/** Format ukuran file dalam byte, mis. "1,2 MB". */
export function formatUkuranFile(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB"];
  let size = bytes / 1024;
  let i = 0;
  while (size >= 1024 && i < units.length - 1) {
    size /= 1024;
    i++;
  }
  return `${size.toLocaleString("id-ID", { maximumFractionDigits: 1 })} ${units[i]}`;
}

/** Inisial nama untuk avatar, mengabaikan gelar. Mis. "Dr. I Made Suardana, S.T." → "IM". */
export function inisial(nama: string): string {
  const tanpaGelar = nama.split(",")[0].replace(/\b(Dr|Ir|Prof|drs?)\.\s*/gi, "");
  return tanpaGelar
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((k) => k[0]?.toUpperCase())
    .join("");
}

/** Buat slug dari judul: huruf kecil, spasi jadi tanda hubung, tanpa simbol. */
export function slugify(teks: string): string {
  return teks
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s-]+/g, "-");
}

/** Ambil teks polos dari HTML (untuk ringkasan). */
export function teksPolos(html: string, max = 160): string {
  const teks = html
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return teks.length > max ? `${teks.slice(0, max).trimEnd()}…` : teks;
}
