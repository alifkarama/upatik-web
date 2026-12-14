# Website UPA TIK Politeknik Negeri Bali

Situs profil dan informasi UPA TIK PNB: profil unit, direktori pegawai, katalog sistem informasi
kampus beserta status pengelolaannya, pusat unduhan dokumen, berita/pengumuman, FAQ, dan kontak.
Konten dikelola lewat panel admin.

Rancangan lengkap: [`docs/rancangan-final.md`](docs/rancangan-final.md). Konvensi kode:
[`CLAUDE.md`](CLAUDE.md).

## Menjalankan

Butuh Node.js 20.9 atau lebih baru.

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Panel admin ada di http://localhost:3000/admin.

## Status saat ini: frontend dengan dummy data (Fase 1–9)

- Semua halaman publik dan admin sudah ada, memakai **dummy data** dari `src/data/dummy/`
  melalui lapisan `src/services/`.
- **Login admin masih contoh (mock):** email `admin@contoh.ac.id`, kata sandi `admin123`.
- Perubahan di panel admin **disimpan di browser** (localStorage) dan belum memengaruhi
  halaman publik. Menu akun → "Kembalikan data contoh" mengembalikan data awal.
- Upload file (foto, logo, dokumen) dibaca di browser saja; belum ke MinIO.
- Laravel REST API + MySQL + MinIO dikerjakan di Fase 10–11.

## Perintah

| Perintah            | Fungsi                                    |
| ------------------- | ----------------------------------------- |
| `npm run dev`       | Server pengembangan                       |
| `npm run build`     | Build produksi                            |
| `npm run start`     | Menjalankan hasil build                   |
| `npm run lint`      | ESLint                                    |
| `npm run format`    | Prettier (termasuk urutan class Tailwind) |
| `npm run typecheck` | Pemeriksaan TypeScript                    |

Variabel lingkungan opsional: `NEXT_PUBLIC_SITE_URL` (URL situs untuk sitemap dan metadata).

## Tampilan berantakan setelah `git pull`?

Gejalanya: font serif, warna hitam-putih, konten menempel ke tepi kiri. Penyebabnya cache
build lama di folder `.next` yang masih memakai CSS versi sebelumnya. Hentikan `npm run dev`
(Ctrl+C), lalu:

```bash
git status            # pastikan tidak ada perubahan lokal di src/app/globals.css
rmdir /s /q .next     # Windows (CMD). PowerShell: Remove-Item -Recurse -Force .next ; Git Bash: rm -rf .next
npm install
npm run dev
```

Lalu muat ulang browser dengan Ctrl+Shift+R.
