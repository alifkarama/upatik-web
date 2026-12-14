# Lapisan API (services)

Semua data untuk halaman lewat fungsi di folder ini. Nama fungsi, parameter, dan tipe kembalian
(lihat `src/types/`) sama untuk kedua sumber data, sehingga komponen tidak perlu tahu sumbernya:

- **Mode API (bawaan):** memanggil Laravel lewat `src/lib/api/server.ts` (kontrak di
  `upatik-api/docs/api.md`). Hanya boleh dipanggil dari Server Component / server.
- **Mode dummy (`NEXT_PUBLIC_USE_DUMMY=true`):** membaca `src/data/dummy/`.

Panel admin memakai data awal dari services, lalu memuat dan menyimpan lewat
`src/lib/admin/use-crud-store.ts` (API atau localStorage sesuai mode).
