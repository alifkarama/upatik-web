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

// Penanda urutan lahir/kasta dalam nama Bali (I, Ni, Made, Nyoman, ...). Dilewati saat membuat inisial
// karena hampir semua pegawai memakainya, sehingga "I Nyoman ..." selalu menghasilkan "IN".
const PENANDA_NAMA_BALI = new Set(
  "i ni ida bagus ayu gusti anak agung gede putu wayan made kadek nengah nyoman komang ketut luh".split(
    " ",
  ),
);

/**
 * Inisial nama untuk avatar, mengabaikan gelar dan penanda nama Bali.
 * Mis. "Dr. I Ketut Suja, SE" → "KS", "I Nyoman Agus Nugraha" → "AN", "Imran" → "IM".
 */
export function inisial(nama: string): string {
  const kata = nama
    .split(",")[0]
    .replace(/\b(Dr|Ir|Prof|drs?)\.\s*/gi, "")
    .split(/\s+/)
    .filter(Boolean);
  const inti = kata.filter((k) => !PENANDA_NAMA_BALI.has(k.toLowerCase()));
  let pilih: string[];
  if (inti.length >= 2) pilih = [inti[0], inti[inti.length - 1]];
  else if (inti.length === 1 && kata.length > 1)
    pilih = [kata[kata.indexOf(inti[0]) - 1] ?? "", inti[0]];
  else if (kata.length === 1) return kata[0].slice(0, 2).toUpperCase();
  else pilih = kata.slice(0, 2);
  return pilih.map((k) => k[0]?.toUpperCase() ?? "").join("");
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

/** Deskripsi sistem versi pendek untuk kartu kecil: tanpa akhiran "Politeknik Negeri Bali" dan titik. */
export function deskripsiSingkat(deskripsi: string): string {
  return deskripsi
    .replace(/\s*(di\s+)?Politeknik Negeri Bali\.?\s*$/i, "")
    .replace(/\.\s*$/, "")
    .trim();
}
