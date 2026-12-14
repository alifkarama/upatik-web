# Perancangan Website UPA TIK Politeknik Negeri Bali (Final Gabungan)

Status: Final gabungan · Diperbarui 2026-12-14 · Penyusun: Rams

**Aturan sumber:** Rancangan Final Website UPA TIK (`rancangan-final-upa-tik.md`, 2026-12-14) adalah sumber utama untuk scope, sitemap, struktur folder, model data, dan aturan tambahan. Jika PRD (Draf v1, Claude Docs rev 15, 2026-11-18) berbeda, yang dipakai adalah rancangan final. Bagian PRD yang tetap dipakai adalah tujuan, pengguna, non-fungsional, metrik, dan risiko, karena rancangan final tidak membahasnya.

Belum tergabung: `rancangan-frontend-upa-tik.md`, `CLAUDE.md`, dan `daftar-skill-claude-code.md`.

---

## 1. Ringkasan

Website UPA TIK baru adalah situs **profil dan informasi** untuk Unit Pelaksana Teknis Teknologi Informasi dan Komunikasi Politeknik Negeri Bali (PNB). Situs ini bukan situs layanan atau transaksi: tidak ada pengajuan, tiket, atau login untuk pengunjung.

Situs menjawab tiga kebutuhan sivitas:

- Mengetahui siapa UPA TIK dan apa tugasnya.
- Menemukan sistem informasi kampus beserta status pengelolaannya dan link aksesnya.
- Mengunduh dokumen resmi (formulir, panduan, template, kebijakan).

Konten dikelola admin UPA TIK lewat panel admin. Arsitektur: Next.js + Laravel REST API + MySQL + MinIO. Frontend dikerjakan dulu dengan dummy data.

## 2. Tujuan dan non-tujuan

**Tujuan**

1. Menjadi sumber resmi profil UPA TIK: visi-misi, tupoksi, struktur organisasi, pegawai, dan maklumat pelayanan.
2. Menjadi pintu masuk ke sistem informasi kampus lewat katalog sistem dan grid Akses Cepat di beranda.
3. Menyediakan pusat unduhan dokumen resmi.
4. Menyampaikan berita dan pengumuman UPA TIK.
5. Memudahkan admin mengelola konten tanpa menyentuh kode.

**Non-tujuan**

- Menerima permohonan layanan, tiket, atau pengaduan.
- Menampilkan status server atau uptime real-time.
- Menjadi sistem autentikasi atau SSO bagi sistem kampus lain.

## 3. Pengguna sasaran

| Pengguna                   | Kebutuhan utama                                 | Halaman yang paling sering dipakai           |
| -------------------------- | ----------------------------------------------- | -------------------------------------------- |
| Mahasiswa                  | Link ke SIAKAD, e-learning, email; panduan akun | Beranda (Akses Cepat), Sistem, Download, FAQ |
| Dosen dan tendik           | Link sistem, software berlisensi, formulir      | Sistem, Download, Layanan                    |
| Unit atau jurusan lain     | Mencari PIC sistem, kebijakan TIK               | Sistem detail, Profil pegawai, Download      |
| Publik dan calon mahasiswa | Mengenal UPA TIK, kontak                        | Profil, Kontak                               |
| Admin UPA TIK              | Mengelola konten                                | Panel admin                                  |

## 4. Ruang lingkup

**Masuk scope (v1)**

- Halaman publik: Beranda, Profil (visi-misi, tupoksi, struktur organisasi, direktori pegawai, maklumat), Layanan, Sistem, Download, Informasi, FAQ, Kontak.
- Panel admin untuk semua konten di atas, berupa CRUD sederhana tanpa status workflow.
- Empat tambahan dari benchmark: grid Akses Cepat, katalog software berlisensi, dokumen kebijakan TIK di Download, dan media sosial resmi di pengaturan situs.
- Dua fitur baru: **Detail Pegawai** dan **Daftar Sistem yang Dikelola UPA TIK**.

**Dikeluarkan dari scope**

- Helpdesk / tiket (sudah ada sistem terpisah).
- Pengajuan / reset akun email dan SIAKAD, serta pengajuan akses WiFi (belum saatnya).
- Pengumuman pemeliharaan server (pemeliharaan bersifat reaktif).
- Modul galeri (foto kegiatan disisipkan di konten Informasi).
- Halaman struktur organisasi terpisah di admin (diatur lewat "atasan langsung" pada CRUD Pegawai).
- Modul pengaduan, halaman ISO 27001 lengkap, dan status uptime real-time.

Benchmark: website UPT TIK UTM, Undiksha, Unri, UBB, Unitri, UBT, UNG, dan Untirta.

## 5. Sitemap publik

```text
/
└── Beranda                            → section "Akses Cepat" (Sistem dengan tampil_di_beranda = true)

/profil                                → satu halaman mengalir dengan navigasi bagian (anchor):
│                                        #visi-misi, #tupoksi, #struktur-organisasi (org chart dari
│                                        data Pegawai), #pegawai (direktori; detail di modal),
│                                        #maklumat-pelayanan
└── /profil/pegawai/[slug]             → detail pegawai (tautan langsung / SEO)

/layanan                               → deskripsi layanan (informatif, tanpa form)

/sistem                                → daftar sistem, dengan status kelola
└── /sistem/[slug]                     → detail sistem

/download                              → formulir, panduan, template, kebijakan
/informasi
└── /informasi/[slug]
/faq
/kontak                                → informasi kontak saja, tanpa form
```

Perubahan dari rancangan Agustus: route helpdesk, akun, WiFi, dan `/tiket/status` dihapus; `/informasi/pemeliharaan` dihapus; `/profil/pegawai` dan `/sistem` ditambahkan.

Perubahan Desember 2026 (permintaan pemilik, mengikuti pola jti.pnb.ac.id/profile): submenu Profil dihapus. `/profil/visi-misi`, `/profil/tupoksi`, `/profil/struktur-organisasi`, `/profil/pegawai`, dan `/profil/maklumat-pelayanan` digabung menjadi bagian-bagian di `/profil`; URL lama dialihkan permanen (308) ke anchor yang sesuai lewat `redirects` di `next.config.ts`. Direktori pegawai berupa kartu yang membuka detail di modal.

**Isi halaman publik**

| Route                                | Isi                                                                                                        |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| `/`                                  | Hero, grid Akses Cepat, statistik ringkas (jumlah sistem dan pegawai dari query), informasi terbaru        |
| `/profil`                            | Visi-misi, tupoksi, struktur organisasi, direktori pegawai (detail di modal), maklumat pelayanan           |
| `/profil/pegawai/[slug]`             | Foto, jabatan, bidang keahlian, atasan langsung, sistem yang menjadi tanggung jawabnya sebagai PIC, kontak |
| `/sistem`                            | Katalog dengan filter kategori (termasuk `software_lisensi`) dan pencarian; badge status kelola            |
| `/sistem/[slug]`                     | Deskripsi, status kelola, PIC, link akses                                                                  |
| `/download`                          | Dokumen per kategori, pencarian, unduh dari MinIO                                                          |
| `/informasi` dan `/informasi/[slug]` | Berita dan pengumuman; konten rich text dengan foto kegiatan                                               |
| `/faq`                               | Tanya-jawab per kategori (accordion)                                                                       |
| `/kontak`                            | Alamat, email, telepon, jam layanan, peta, media sosial resmi                                              |

Elemen global: header dengan navigasi, footer dengan kontak dan media sosial, breadcrumb di halaman dalam, halaman 404.

## 6. Sitemap admin

```text
/admin/login
/admin/dashboard
/admin/konten                          → CMS profil (visi-misi, tupoksi, maklumat); struktur TIDAK di sini
/admin/pegawai                         → CRUD pegawai, termasuk "atasan langsung" yang membentuk struktur
/admin/sistem                          → CRUD sistem
/admin/layanan                         → CRUD deskripsi layanan
/admin/informasi                       → CRUD berita dan pengumuman
/admin/download                        → CRUD dokumen
/admin/faq                             → CRUD FAQ
/admin/pengguna                        → akun admin
/admin/pengaturan                      → konfigurasi situs
```

Modul `/admin/pengajuan` dan `/admin/struktur` tidak dibuat.

**Fungsi per halaman admin**

| Route               | Fungsi                                                                              |
| ------------------- | ----------------------------------------------------------------------------------- |
| `/admin/login`      | Login admin                                                                         |
| `/admin/dashboard`  | Ringkasan jumlah konten, informasi terbaru                                          |
| `/admin/pegawai`    | CRUD pegawai; pilih atasan langsung (`parent_id`) dan `level`; pratinjau org chart  |
| `/admin/sistem`     | CRUD sistem: kategori, status kelola, PIC, link, toggle `tampil_di_beranda`, urutan |
| `/admin/layanan`    | CRUD deskripsi layanan                                                              |
| `/admin/informasi`  | CRUD berita dan pengumuman dengan editor rich text dan sisipan gambar               |
| `/admin/download`   | Unggah dan kelola dokumen per kategori                                              |
| `/admin/faq`        | CRUD FAQ                                                                            |
| `/admin/konten`     | Edit visi-misi, tupoksi, maklumat                                                   |
| `/admin/pengguna`   | Akun admin (satu peran di v1; lihat bagian 14)                                      |
| `/admin/pengaturan` | Identitas, kontak, jam layanan, media sosial                                        |

Aturan umum: setiap daftar punya pencarian dan paginasi; hapus selalu dengan konfirmasi; slug dibuat otomatis dari judul dan dapat diedit; file diunggah ke MinIO.

## 7. Struktur folder

```text
features/
├── public/
│   ├── home/components/
│   │   ├── akses-cepat.tsx              ← baru
│   │   └── statistik-ringkas.tsx
│   ├── profil/components/
│   │   ├── struktur-chart.tsx
│   │   ├── pegawai-list.tsx             ← baru
│   │   └── pegawai-detail.tsx           ← baru
│   ├── layanan/
│   ├── sistem/                          ← baru
│   │   └── components/
│   │       ├── sistem-list.tsx
│   │       ├── sistem-detail.tsx
│   │       └── status-kelola-badge.tsx
│   ├── informasi/
│   ├── download/
│   ├── faq/
│   └── kontak/
│
└── admin/
    ├── dashboard/
    ├── konten/
    ├── pegawai/                         ← baru
    ├── sistem/                          ← baru
    ├── layanan/
    ├── informasi/
    ├── download/
    ├── pengguna/
    └── pengaturan/
```

## 8. Model data

Delapan entity. Field yang dicetak tebal adalah keputusan rancangan Agustus 2026.

| Entity        | Field                                                                                                                                                                                                                                                                                     | Catatan                                                          |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `Pegawai`     | id, slug, nama, jabatan, **kategori_jabatan** (kepala unit / koordinator / staf), **`parent_id`**, **`level`**, bidang_keahlian, foto, email, no_telp (opsional), urutan                                                                                                                  | Org chart dari `parent_id` + `level`. Tidak ada entity Struktur. |
| `Sistem`      | id, slug, nama, deskripsi, **kategori** (akademik / jaringan / email / infrastruktur / **software_lisensi** / lainnya), **status_kelola** (dikelola_upatik / bukan_tanggung_jawab_upatik / dikelola_bersama), pic_id (opsional), url_akses, **`tampil_di_beranda`** (default false), logo | Status kelola wajib tampil jelas di UI                           |
| `Layanan`     | id, slug, nama, deskripsi                                                                                                                                                                                                                                                                 | Murni informatif                                                 |
| `Informasi`   | id, slug, judul, konten (rich text), tipe (berita / pengumuman), thumbnail, tanggal_publish                                                                                                                                                                                               | Foto kegiatan di konten                                          |
| `Download`    | id, judul, kategori (formulir / panduan / template / **kebijakan**), file_url, file_size, updated_at                                                                                                                                                                                      |                                                                  |
| `Faq`         | id, pertanyaan, jawaban, kategori, urutan                                                                                                                                                                                                                                                 |                                                                  |
| `SiteSetting` | key-value: alamat, jam_kerja, whatsapp, email, maps_embed, instagram_url, media_sosial_lain                                                                                                                                                                                               | Singleton                                                        |
| `User`        | nama, email, password, role                                                                                                                                                                                                                                                               | Akun admin                                                       |

Statistik ringkas di beranda memakai query count, bukan entity baru.

## 9. Arsitektur teknis

Next.js memegang seluruh UI dan routing. Laravel hanya menyajikan REST API.

| Lapisan          | Teknologi                                                 | Tanggung jawab                                            |
| ---------------- | --------------------------------------------------------- | --------------------------------------------------------- |
| Frontend         | Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui | Halaman publik dan admin, routing, state, pemanggilan API |
| Backend          | Laravel (REST API saja)                                   | Autentikasi admin, validasi, CRUD, upload file            |
| Database         | MySQL                                                     | Data konten                                               |
| Penyimpanan file | MinIO (S3-compatible)                                     | Foto pegawai, logo sistem, dokumen, gambar informasi      |

Prinsip kerja:

- Frontend penuh lebih dulu dengan dummy data. Lapisan API (service/fetcher) bisa ditukar ke endpoint Laravel tanpa mengubah komponen.
- Kontrak API mengikuti bentuk dummy data.
- Konvensi kode dan struktur folder dicatat di `CLAUDE.md`.

## 10. Kebutuhan non-fungsional

| Aspek            | Kebutuhan                                                                                            |
| ---------------- | ---------------------------------------------------------------------------------------------------- |
| Responsif        | Tampil baik di layar 360 px hingga desktop                                                           |
| Kinerja          | Halaman publik dirender server/statis dengan revalidasi; target Lighthouse Performance ≥ 90 (usulan) |
| Aksesibilitas    | WCAG 2.1 AA                                                                                          |
| SEO              | Metadata per halaman, Open Graph, sitemap.xml, robots.txt, URL berbasis slug                         |
| Keamanan         | Autentikasi token untuk admin; validasi di Laravel; batas tipe dan ukuran upload; HTTPS              |
| Kemudahan kelola | Konten publik dapat diubah dari admin tanpa deploy ulang                                             |
| Bahasa           | Bahasa Indonesia                                                                                     |

Tidak ada form transaksional publik, sehingga anti-spam dan rate-limiting belum diperlukan di fase ini.

## 11. Fase pengerjaan

Sebelas fase berurutan. Fase 1–9 hanya frontend dengan dummy data; Laravel masuk di fase 10–11.

| #   | Fase                | Kriteria selesai                                                                                                                                                                                        |
| --- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Foundation          | Next.js + TypeScript + Tailwind + shadcn/ui berjalan; lint dan format aktif                                                                                                                             |
| 2   | Folder Architecture | Struktur folder final tercatat di `CLAUDE.md`                                                                                                                                                           |
| 3   | Design System       | Token warna, tipografi, spacing; komponen dasar shadcn disesuaikan                                                                                                                                      |
| 4   | Global Components   | Header, footer, breadcrumb, card, tabel, empty state, pagination                                                                                                                                        |
| 5   | Public Layout       | Layout publik responsif dengan navigasi                                                                                                                                                                 |
| 6   | Public Pages        | Halaman publik tampil dengan dummy data, urutan: Profil (visi-misi, tupoksi, struktur) → Direktori pegawai → Layanan → Daftar sistem (dengan badge status kelola) → Informasi → Download → FAQ → Kontak |
| 7   | Admin Layout        | Sidebar, topbar, layout terproteksi (mock auth)                                                                                                                                                         |
| 8   | Admin Pages         | CRUD dengan urutan: Login → Layout → Dashboard → Konten profil → Pegawai → Sistem → Layanan → Informasi → Download → FAQ → Pengguna dan pengaturan                                                      |
| 9   | Dummy Data & State  | Dummy data untuk semua entity; state CRUD di sisi klien                                                                                                                                                 |
| 10  | API Layer           | Service/fetcher terpusat; kontrak endpoint terdokumentasi                                                                                                                                               |
| 11  | Integrasi Laravel   | Endpoint Laravel + MySQL + MinIO; dummy data dilepas                                                                                                                                                    |

## 12. Metrik keberhasilan

Semua target adalah usulan awal.

| Metrik                                                             | Target                           |
| ------------------------------------------------------------------ | -------------------------------- |
| Sistem kampus yang tercatat di katalog lengkap dengan PIC dan link | 100% sistem yang dikenal UPA TIK |
| Dokumen resmi tersedia di `/download`                              | 100% dokumen yang masih berlaku  |
| Informasi baru terbit                                              | Minimal 2 per bulan              |
| Konten diperbarui admin tanpa bantuan developer                    | Semua konten publik              |
| Lighthouse Performance dan Accessibility                           | ≥ 90                             |

## 13. Aturan tambahan, asumsi, dan risiko

**Aturan dari rancangan final**

1. Status kelola sistem wajib tampil jelas (dikelola UPA TIK atau bukan tanggung jawab UPA TIK). Jangan ambigu di UI.
2. `Pegawai` dan `Sistem` terhubung lewat `pic_id`. Field ini opsional.
3. Tidak ada form transaksional publik, sehingga anti-spam ditunda.
4. Akses Cepat dan `software_lisensi` tidak menambah modul admin; cukup lewat CRUD `Sistem`.
5. Dokumen kebijakan TIK cukup sebagai `Download` berkategori `kebijakan`.

**Asumsi**

- Hanya staf UPA TIK yang menjadi admin; pengunjung tidak pernah login.
- Data sistem dan PIC dari unit lain atau vendor bisa dikumpulkan UPA TIK.
- Server untuk Laravel, MySQL, dan MinIO disediakan UPA TIK sendiri.

**Risiko**

| Risiko                                        | Dampak                  | Mitigasi                                                 |
| --------------------------------------------- | ----------------------- | -------------------------------------------------------- |
| Bentuk dummy data menyimpang dari API Laravel | Integrasi fase 11 mahal | Tetapkan kontrak API (tipe TypeScript) di fase 9–10      |
| Data katalog sistem basi                      | Link mati, PIC salah    | Tampilkan tanggal pembaruan; tinjau katalog per semester |
| Konten awal belum siap saat rilis             | Halaman kosong          | Kumpulkan konten paralel dengan fase 6–8                 |

## 14. Keputusan atas selisih sumber

Berikut keputusan untuk selisih antara rancangan final dan PRD. Semuanya mengikuti rancangan final, kecuali dinyatakan lain.

| Topik              | Keputusan                                                                           | Yang tidak dipakai dari PRD                              |
| ------------------ | ----------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Field `Pegawai`    | Pakai daftar rancangan final (kategori_jabatan, bidang_keahlian, no_telp)           | nip, aktif                                               |
| Pengelola `Sistem` | Pakai `status_kelola` (3 nilai). Field pengelola dan nama_pengelola dihapus.        | pengelola (upa_tik / unit_lain / vendor), nama_pengelola |
| Kategori `Sistem`  | Pakai daftar rancangan final                                                        | —                                                        |
| Struktur profil    | Halaman terpisah: visi-misi, tupoksi, struktur, maklumat                            | Satu halaman `/profil`                                   |
| Admin profil       | `/admin/konten`                                                                     | `/admin/profil`                                          |
| Dashboard          | `/admin/dashboard`                                                                  | `/admin`                                                 |
| Pengaturan         | Key-value dengan field rancangan final (whatsapp, instagram_url, dll.)              | Field tabel PRD                                          |
| `Informasi`        | Tipe, thumbnail, tanggal_publish. Status draf/terbit tidak dipakai.                 | jenis, status, published_at, author_id                   |
| `Download`         | file_url, file_size, updated_at                                                     | file_path, tanggal_terbit                                |
| `/kontak`          | Informasi saja, tanpa form                                                          | Form pesan (pertanyaan terbuka di PRD)                   |
| Fase               | 11 fase dari PRD, dengan urutan halaman dari rancangan final di fase 6 dan 8        | Urutan 11 fase tidak berubah                             |
| Akun admin         | Satu peran di v1. RBAC ditunda. `role` tetap ada di model agar bisa ditambah nanti. | Pertanyaan terbuka RBAC                                  |

**Catatan keputusan:** Status draf/terbit pada `Informasi` dihapus mengikuti rancangan final. Jika ternyata berita perlu disimpan sebagai draf sebelum tayang, field ini perlu ditambahkan kembali. Ini perlu dikonfirmasi.

**Masih terbuka** (tidak bisa diputuskan dari dokumen ini):

- [ ] Apakah website ini nantinya digabung ke PNB Web Management Platform (CMS multi-tenant)?
- [ ] Domain dan target tanggal rilis?
- [ ] Apakah daftar halaman admin sudah sama dengan rancangan asli (rancangan final sudah memuatnya, tetapi perlu dicek bila ada versi lain)?

## 15. Riwayat keputusan

1. **Perancangan (Agustus 2026).** Fitur unit PNB dipetakan ke kebutuhan UPA TIK. Helpdesk, reset akun, WiFi, dan pengumuman maintenance dikeluarkan. Direktori pegawai dan katalog sistem ditambahkan. `StrukturOrganisasi` digantikan `parent_id` + `level`.
2. **Benchmark.** Delapan situs UPT TIK kampus lain dibandingkan. Empat tambahan diadopsi.
3. **Rancangan final.** Modul `Pengajuan` dihapus. Admin menjadi CRUD seragam. Status kelola sistem dibuat wajib tampil.
4. **Tooling.** Prinsip andrej-karpathy digabung ke `CLAUDE.md`. Skill frontend untuk fase 1–9; skill backend ditunda ke fase 10–11. `secondsky/claude-skills` opsional untuk RBAC.
5. **PRD (November 2026).** Ringkasan desain menjadi PRD Draf v1. Bagian yang bertentangan dengan rancangan final sudah diputuskan di bagian 14.
6. **Konsolidasi (Desember 2026).** Tiga sumber digabung dalam dokumen ini.

## 16. Dokumen yang belum tergabung

| Dokumen                         | Status                                                           |
| ------------------------------- | ---------------------------------------------------------------- |
| `rancangan-frontend-upa-tik.md` | Disebut sebagai dasar oleh rancangan final. Belum ada di proyek. |
| `CLAUDE.md`                     | Belum ada di proyek.                                             |
| `daftar-skill-claude-code.md`   | Belum ada di proyek.                                             |

Skill Claude Code per fase:

| Fase            | Skill                                         |
| --------------- | --------------------------------------------- |
| Frontend (1–9)  | `shadcn-claude-skill`, `jezweb/claude-skills` |
| Backend (10–11) | `laravel-api-skill`, `superpowers-laravel`    |
| Opsional        | `secondsky/claude-skills` untuk RBAC          |

## 17. Sumber

1. Rancangan Final Website UPA TIK (file yang diunggah, 2026-12-14).
2. PRD Website UPA TIK, Draf v1 (Claude Docs rev 15, 2026-11-18): https://claude.ai/artifact/LNcKFsHVpZbJ8aXTi5ALpT
3. Rangkuman sesi perancangan (Agustus sampai Desember 2026).
4. UPA TIK web ecosystem specification (diperbarui 2026-09-24). Belum dibuka; perlu dicek langsung di claude.ai.
