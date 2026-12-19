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

Struktur final (Fase 2). Semua kode ada di `src/`. Folder yang belum berisi kode memakai `.gitkeep`; hapus `.gitkeep` begitu file pertama masuk.

```text
src/
├── app/                              # routing saja; page.tsx dan layout.tsx tipis yang memanggil features
│   ├── (public)/                     # halaman publik (sitemap bagian 5), layout publik di Fase 5
│   ├── admin/                        # panel admin (sitemap bagian 6), layout admin di Fase 7
│   ├── layout.tsx                    # root layout: font, metadata dasar, lang="id"
│   └── globals.css                   # Tailwind + token tema shadcn
├── features/                         # komponen dan logika per fitur (bagian 7 rancangan)
│   ├── public/
│   │   ├── home/components/          # hero.tsx (papan direktori Akses Cepat + ringkasan angka)
│   │   ├── profil/components/        # profil-section(-nav).tsx, struktur-chart.tsx, pegawai-directory.tsx (modal), pegawai-detail.tsx
│   │   ├── layanan/components/
│   │   ├── sistem/components/        # sistem-list.tsx, sistem-detail.tsx, status-kelola-badge.tsx
│   │   ├── informasi/components/
│   │   ├── download/components/
│   │   ├── faq/components/
│   │   └── kontak/components/
│   └── admin/
│       ├── dashboard/components/
│       ├── konten/components/        # visi-misi, tupoksi, maklumat
│       ├── pegawai/components/       # termasuk pilih atasan langsung + pratinjau org chart
│       ├── sistem/components/
│       ├── layanan/components/
│       ├── informasi/components/
│       ├── download/components/
│       ├── faq/components/
│       ├── pengguna/components/
│       └── pengaturan/components/
├── components/
│   ├── ui/                           # komponen shadcn (hasil `shadcn add`, boleh disesuaikan)
│   ├── layout/                       # header, footer, logo, page-header (judul + breadcrumb)
│   ├── common/                       # dipakai lintas fitur: empty-state, pagination-nav, search-box,
│   │                                 # filter-chips, rich-text, avatar-pegawai, status-kelola-badge
│   └── admin/                        # kerangka admin: shell (guard), sidebar, topbar, resource-manager
│                                     # (CRUD seragam), form-field, slug-field, file-input, rich-text-editor
├── services/                         # lapisan API per entity: pegawai.ts, sistem.ts, ... (dummy → Laravel)
├── data/dummy/                       # dummy data per entity: pegawai.ts, sistem.ts, ...
├── types/                            # tipe entity = kontrak API: pegawai.ts, sistem.ts, ...
└── lib/
    ├── utils.ts                      # cn()
    ├── format.ts                     # tanggal, ukuran file, slugify, inisial, teks polos
    ├── paginate.ts, url.ts           # paginasi/pencarian dummy, penyusun query string
    ├── admin/                        # mock-auth, use-sesi, use-crud-store (state CRUD di browser)
    └── config/                       # design-tokens, label enum, navigasi, status-kelola, site
```

Isi folder fitur bila perlu: `components/`, `hooks/`, `utils.ts`. File yang hanya dipakai satu fitur tetap di folder fitur itu; yang dipakai lebih dari satu fitur pindah ke `components/` atau `lib/`. Satu file per entity di `types/`, `services/`, dan `data/dummy/`, dengan nama file sama (contoh `types/sistem.ts`, `services/sistem.ts`, `data/dummy/sistem.ts`).

Alur data: `app/**/page.tsx` → `services/*` → `data/dummy/*` (nanti: endpoint Laravel). Komponen di `features/` menerima data lewat props atau memanggil service, tidak pernah meng-import `data/dummy` langsung.

### Peta route ke fitur

| Route publik                                                                                                                                   | Folder fitur                |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| `/`                                                                                                                                            | `features/public/home`      |
| `/profil` (satu halaman, anchor `#visi-misi`, `#tupoksi`, `#struktur-organisasi`, `#pegawai`, `#maklumat-pelayanan`), `/profil/pegawai/[slug]` | `features/public/profil`    |
| `/layanan`                                                                                                                                     | `features/public/layanan`   |
| `/sistem`, `/sistem/[slug]`                                                                                                                    | `features/public/sistem`    |
| `/informasi`, `/informasi/[slug]`                                                                                                              | `features/public/informasi` |
| `/download`                                                                                                                                    | `features/public/download`  |
| `/faq`                                                                                                                                         | `features/public/faq`       |
| `/kontak`                                                                                                                                      | `features/public/kontak`    |

| Route admin                        | Folder fitur                                                             |
| ---------------------------------- | ------------------------------------------------------------------------ |
| `/admin/login`, `/admin/dashboard` | `features/admin/dashboard` (login memakai layout terpisah tanpa sidebar) |
| `/admin/konten`                    | `features/admin/konten`                                                  |
| `/admin/pegawai`                   | `features/admin/pegawai`                                                 |
| `/admin/sistem`                    | `features/admin/sistem`                                                  |
| `/admin/layanan`                   | `features/admin/layanan`                                                 |
| `/admin/informasi`                 | `features/admin/informasi`                                               |
| `/admin/download`                  | `features/admin/download`                                                |
| `/admin/faq`                       | `features/admin/faq`                                                     |
| `/admin/pengguna`                  | `features/admin/pengguna`                                                |
| `/admin/pengaturan`                | `features/admin/pengaturan`                                              |

Profil adalah satu halaman mengalir (pola jti.pnb.ac.id/profile) tanpa submenu. URL lama `/profil/visi-misi`, `/profil/tupoksi`, `/profil/struktur-organisasi`, `/profil/pegawai`, `/profil/maklumat-pelayanan` dialihkan ke anchor-nya lewat `redirects` di `next.config.ts`. Daftar bagian ada di `features/public/profil/sections.ts`.

Route admin memakai route group: `app/admin/(auth)/login` (tanpa sidebar) dan `app/admin/(panel)/*` (dilindungi `AdminShell`).

`status-kelola-badge.tsx` ada di `components/common/` (bukan `features/public/sistem/` seperti di bagian 7) karena dipakai juga oleh beranda, detail pegawai, dan admin.

Catatan: bagian 7 rancangan tidak mencantumkan `features/admin/faq`, tetapi sitemap admin (bagian 6) punya `/admin/faq`, jadi foldernya ditambahkan. Tidak ada folder untuk `/admin/struktur` atau `/admin/pengajuan`.

## Integrasi API (Fase 10–11)

- Backend: repo `alifkarama/upatik-api` (Laravel). Kontrak endpoint: `docs/api.md` di repo itu.
- `src/lib/config/api.ts`: `USE_DUMMY` (`NEXT_PUBLIC_USE_DUMMY=true` → dummy data + login contoh), `API_URL` (bawaan `http://localhost:8000/api`), nama cookie token.
- Services (`src/services/`) memanggil API lewat `src/lib/api/server.ts` (server saja, `cache: "no-store"`); cabang dummy tetap ada untuk mode tanpa backend.
- Panel admin tidak memanggil Laravel langsung: `src/app/api/auth/*` (login/logout/me) dan `src/app/api/admin/[...path]` meneruskan ke Laravel dengan token Sanctum dari cookie httpOnly (`src/lib/api/bff.ts`). Komponen klien memakai `apiFetch` (`src/lib/api/client.ts`).
- `src/proxy.ts` melindungi `/admin` (tanpa cookie → `/admin/login`); `AdminShell` memeriksa sesi lewat `/api/auth/me`.

## Panel admin

- Login: mode API `admin@pnb.ac.id` / `password` (seeder API); mode dummy `admin@contoh.ac.id` / `admin123`. Sesi lewat `useSesi`, `login`, `logout` di `src/lib/admin/use-sesi.ts`.
- Setiap halaman CRUD memakai `ResourceManager` (daftar + cari + paginasi + dialog form + konfirmasi hapus). Form ditulis sebagai fungsi `renderForm`, bukan komponen di dalam komponen (agar input tidak kehilangan fokus). `onCreate`/`onUpdate`/`onRemove` boleh async; galat validasi 422 dari API tampil di field-nya.
- Data admin lewat `useCrudStore` / `usePersistedState` (`src/lib/admin/use-crud-store.ts`): mode API memuat dari `/api/admin/<entity>` dan menyimpan ke API (file dikirim multipart; `FileInput` mencatat File asli di `file-registry`); mode dummy menyimpan di localStorage.

## Aturan penamaan

| Hal             | Aturan                                   | Contoh                                                                     |
| --------------- | ---------------------------------------- | -------------------------------------------------------------------------- |
| File dan folder | kebab-case                               | `status-kelola-badge.tsx`, `pegawai-directory.tsx`                         |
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
- Status kelola sistem wajib tampil jelas dan tidak ambigu di setiap tempat sistem ditampilkan. Pakai `STATUS_KELOLA` dari `@/lib/config/status-kelola` (label + ikon + varian badge), jangan menulis label atau warna sendiri.

## Design system

- Semua warna ada di `:root` dan `.dark` pada `src/app/globals.css`. Palet saat ini sementara; untuk warna resmi cukup ganti nilainya di sana.
- Arah visual "papan direktori kampus" (redesign 2026-12-19 dengan panduan skill Emil Kowalski, Impeccable, dan Taste): daftar berbaris dengan garis tipis, bidang datar, satu warna biru institusi, aksen kuning marigold yang dipakai hemat.
- Palet sementara: `primary` biru institusi (teks putih lolos AA), `brand` biru lebih terang (ikon/bidang kecil), `ink` biru malam datar (footer), `highlight` kuning marigold (penanda, badge pengumuman, judul kolom footer; bukan teks di atas putih). Token semantik: `success`, `warning`, `info` (masing-masing punya `-soft` dan `-soft-foreground` untuk badge).
- Font: Schibsted Grotesk (`font-heading`), Public Sans (`font-sans`); Geist Mono (`font-mono`) hanya untuk teks teknis seperti slug.
- Larangan gaya (dari Impeccable/Taste): tanpa teks bergradasi, glow/aurora, glassmorphism/blur dekoratif, label kecil kapital di atas judul (eyebrow), template angka besar, kartu ikon seragam sebagai struktur halaman, garis tebal di satu sisi kotak. Kedalaman cukup border; bayangan hanya untuk dialog/popover.
- Daftar (sistem, informasi, layanan, unduhan) berupa baris `divide-y` dengan `row-hover` (latar tipis, hanya perangkat ber-hover). Kartu `rounded-xl` dengan border.
- Gerak (Emil): `press` (skala 0.97 saat ditekan), easing `ease-(--ease-out)`, hover hanya `@media (hover: hover)`, satu momen masuk `enter-rise` di papan direktori beranda; semua mati dengan `prefers-reduced-motion`. Jangan `transition-all`. Target sentuh minimal 44px di HP.
- Tipografi: pakai utility `text-display`, `text-h1` sampai `text-h4`, `text-lead`, bukan ukuran acak.
- Tata letak: `container-page` (lebar maks 1280px + padding samping) dan `section-y` (jarak antarbagian 56/72/96px).
- Varian tambahan: Button `highlight` dan ukuran `xl` (48px, untuk aksi utama publik); Badge `success`, `warning`, `info`, `highlight`.
- Target non-fungsional: responsif dari 360 px, WCAG 2.1 AA, metadata per halaman.
- Format diurus Prettier (lebar baris 100, kutip ganda, titik koma). Jangan memformat manual.
