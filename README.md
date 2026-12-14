# Website UPA TIK Politeknik Negeri Bali

Situs profil dan informasi UPA TIK PNB: profil unit, direktori pegawai, katalog sistem informasi
kampus beserta status pengelolaannya, pusat unduhan dokumen, berita/pengumuman, FAQ, dan kontak.
Konten dikelola lewat panel admin.

Rancangan lengkap: [`docs/rancangan-final.md`](docs/rancangan-final.md). Konvensi kode:
[`CLAUDE.md`](CLAUDE.md).

## Menjalankan (terhubung ke API Laravel)

Butuh Node.js 20.9+ dan backend [`upatik-api`](https://github.com/alifkarama/upatik-api) yang berjalan.

1. **Jalankan API** (di folder `upatik-api`, lihat README-nya untuk instalasi pertama):

   ```bash
   php artisan migrate --seed   # sekali saja: tabel + data awal + akun admin
   php artisan serve            # http://localhost:8000/api
   ```

2. **Jalankan web** (di folder ini):

   ```bash
   npm install
   copy .env.example .env.local   # Windows CMD; Git Bash/macOS/Linux: cp .env.example .env.local
   npm run dev
   ```

3. Buka http://localhost:3000. Panel admin: http://localhost:3000/admin, masuk dengan
   `admin@pnb.ac.id` / `password` (akun dari seeder API; ganti kata sandinya setelah masuk).

Perubahan di panel admin langsung tersimpan di database lewat API dan tampil di halaman publik.

### Tanpa backend (dummy data)

Isi `NEXT_PUBLIC_USE_DUMMY=true` di `.env.local`, lalu jalankan ulang `npm run dev`. Situs memakai
`src/data/dummy/`, login contoh `admin@contoh.ac.id` / `admin123`, dan perubahan admin hanya
disimpan di browser.

### Variabel lingkungan

| Variabel                | Bawaan                      | Fungsi                                         |
| ----------------------- | --------------------------- | ---------------------------------------------- |
| `API_URL`               | `http://localhost:8000/api` | URL API Laravel, dipanggil dari server Next.js |
| `NEXT_PUBLIC_USE_DUMMY` | `false`                     | `true` = pakai dummy data tanpa backend        |
| `NEXT_PUBLIC_SITE_URL`  | `http://localhost:3000`     | URL situs untuk sitemap dan metadata           |

### Cara kerja

- Halaman publik mengambil data di server lewat `src/services/` (tanpa cache, jadi perubahan admin
  langsung terlihat). Bila API mati, tampil halaman "Data belum dapat dimuat".
- Browser tidak memanggil Laravel langsung. Panel admin memanggil route Next.js `/api/auth/*` dan
  `/api/admin/*`, yang meneruskan ke Laravel dengan token Sanctum dari **cookie httpOnly**
  (token tidak pernah tersimpan di localStorage). `src/proxy.ts` mengarahkan `/admin` ke halaman
  login bila belum masuk.
- Upload foto, logo, thumbnail, dokumen, dan gambar di editor dikirim ke Laravel (disk lokal atau
  MinIO sesuai `UPLOAD_DISK` di API).

## Perintah

| Perintah            | Fungsi                                    |
| ------------------- | ----------------------------------------- |
| `npm run dev`       | Server pengembangan                       |
| `npm run build`     | Build produksi                            |
| `npm run start`     | Menjalankan hasil build                   |
| `npm run lint`      | ESLint                                    |
| `npm run format`    | Prettier (termasuk urutan class Tailwind) |
| `npm run typecheck` | Pemeriksaan TypeScript                    |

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
