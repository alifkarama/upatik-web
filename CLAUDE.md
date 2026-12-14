@AGENTS.md

# Website UPA TIK Politeknik Negeri Bali

Situs **profil dan informasi** UPA TIK PNB. Bukan situs layanan: tidak ada pengajuan, tiket, form publik, atau login pengunjung. Hanya admin UPA TIK yang login (panel `/admin`).

Acuan utama: [`docs/rancangan-final.md`](docs/rancangan-final.md). Jika ada yang bertentangan dengan file ini, rancangan final yang dipakai, lalu perbarui file ini.

## Stack

| Lapisan              | Teknologi                                                                    |
| -------------------- | ---------------------------------------------------------------------------- |
| Frontend             | Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS v4      |
| Komponen UI          | shadcn/ui gaya `base-nova` (primitive `@base-ui/react`), ikon `lucide-react` |
| Backend (fase 10–11) | Laravel, hanya REST API                                                      |
| Database / file      | MySQL; MinIO (S3-compatible) untuk foto, logo, dokumen, gambar               |

Next.js versi ini punya perubahan besar dari versi lama. Baca panduan di `node_modules/next/dist/docs/` sebelum memakai API Next.js yang belum pernah dipakai di proyek ini.

## Perintah

```bash
npm run dev           # server pengembangan
npm run build         # build produksi (wajib lolos sebelum commit)
npm run lint          # ESLint (next core-web-vitals + typescript + prettier)
npm run lint:fix
npm run format        # Prettier, termasuk urutan class Tailwind
npm run format:check
npm run typecheck     # tsc --noEmit
npx shadcn@latest add <komponen>   # tambah komponen shadcn ke src/components/ui
```

Sebelum commit: `npm run lint && npm run format:check && npm run build`.

## Prinsip kerja

1. **Frontend dulu dengan dummy data** (fase 1–9). Laravel baru masuk di fase 10–11.
2. **Komponen tidak pernah membaca dummy data langsung.** Semua data lewat lapisan API (`src/services/`), yang untuk sementara mengembalikan data dari `src/data/dummy/`. Saat integrasi Laravel, hanya isi service yang diganti; komponen tidak berubah.
3. **Tipe entity adalah kontrak API.** Tipe di `src/types/` mengikuti model data rancangan (bagian 8). Bentuk dummy data dan respons Laravel nanti harus sama dengan tipe ini.
4. Kerjakan fase berurutan sesuai bagian 11 rancangan. Jangan mulai fase berikutnya sebelum fase berjalan dikonfirmasi.
5. Buat perubahan sekecil mungkin yang menyelesaikan tugas. Jangan menambah fitur, abstraksi, atau dependency yang tidak diminta. Kalau ragu atau ada lebih dari satu tafsiran, tanyakan dulu.
6. Fitur di luar scope (helpdesk/tiket, pengajuan akun/WiFi, pengumuman pemeliharaan, galeri, pengaduan, status uptime) tidak dibuat.

## Struktur folder

Struktur target (difinalkan di Fase 2). Semua kode ada di `src/`.

```text
src/
├── app/                      # routing saja: page.tsx, layout.tsx tipis yang memanggil komponen features
│   ├── (public)/             # halaman publik (sitemap bagian 5)
│   └── admin/                # panel admin (sitemap bagian 6)
├── features/                 # logika dan komponen per fitur (bagian 7 rancangan)
│   ├── public/
│   │   ├── home/components/        # akses-cepat.tsx, statistik-ringkas.tsx
│   │   ├── profil/components/      # struktur-chart.tsx, pegawai-list.tsx, pegawai-detail.tsx
│   │   ├── layanan/
│   │   ├── sistem/components/      # sistem-list.tsx, sistem-detail.tsx, status-kelola-badge.tsx
│   │   ├── informasi/
│   │   ├── download/
│   │   ├── faq/
│   │   └── kontak/
│   └── admin/
│       ├── dashboard/  konten/  pegawai/  sistem/  layanan/
│       └── informasi/  download/  pengguna/  pengaturan/
├── components/
│   ├── ui/                   # komponen shadcn (hasil `shadcn add`, boleh disesuaikan)
│   └── layout/               # header, footer, breadcrumb, sidebar admin, dll.
├── services/                 # lapisan API/fetcher per entity (dummy sekarang, Laravel nanti)
├── data/dummy/               # dummy data per entity
├── types/                    # tipe TypeScript per entity (kontrak API)
└── lib/                      # utilitas (utils.ts, config, format tanggal/ukuran file)
```

Isi folder fitur bila perlu: `components/`, `hooks/`, `utils.ts`. File yang hanya dipakai satu fitur tetap di folder fitur itu; yang dipakai lebih dari satu fitur pindah ke `components/` atau `lib/`.

## Aturan penamaan

| Hal             | Aturan                                   | Contoh                                                                     |
| --------------- | ---------------------------------------- | -------------------------------------------------------------------------- |
| File dan folder | kebab-case                               | `status-kelola-badge.tsx`, `pegawai-list.tsx`                              |
| Komponen React  | PascalCase, named export                 | `export function StatusKelolaBadge()`                                      |
| Hook            | camelCase diawali `use`                  | `useSistemFilter`                                                          |
| Fungsi service  | kata kerja + entity                      | `getSistemList`, `getPegawaiBySlug`                                        |
| Tipe/interface  | PascalCase, nama entity                  | `Pegawai`, `Sistem`, `SiteSetting`                                         |
| Field data      | snake_case, sama persis dengan rancangan | `status_kelola`, `tampil_di_beranda`, `pic_id`                             |
| Nilai enum      | string literal union, snake_case         | `"dikelola_upatik" \| "bukan_tanggung_jawab_upatik" \| "dikelola_bersama"` |
| Route           | Bahasa Indonesia, kebab-case, pakai slug | `/profil/maklumat-pelayanan`, `/sistem/[slug]`                             |

Nama domain memakai Bahasa Indonesia sesuai rancangan (pegawai, sistem, layanan, informasi). Teks UI seluruhnya Bahasa Indonesia.

## Konvensi kode

- Server Component secara default; tambahkan `"use client"` hanya untuk komponen yang butuh state, event, atau API browser.
- Import pakai alias `@/` (contoh `@/components/ui/button`), bukan path relatif yang panjang.
- Gabungkan class dengan `cn()` dari `@/lib/utils`. Pakai token warna tema (`bg-primary`, `text-muted-foreground`), bukan warna mentah seperti `bg-zinc-50`.
- Status kelola sistem wajib tampil jelas dan tidak ambigu di setiap tempat sistem ditampilkan.
- Target non-fungsional: responsif dari 360 px, WCAG 2.1 AA, metadata per halaman.
- Format diurus Prettier (lebar baris 100, kutip ganda, titik koma). Jangan memformat manual.
