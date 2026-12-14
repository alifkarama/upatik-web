# Lapisan API (services)

Semua data untuk halaman lewat fungsi di folder ini. Saat ini fungsi membaca dummy data dari
`src/data/dummy/`. Pada Fase 10–11, isi fungsi diganti dengan pemanggilan endpoint Laravel;
nama fungsi, parameter, dan tipe kembalian (lihat `src/types/`) tidak berubah, sehingga
komponen tidak perlu diubah.

Panel admin memakai data awal dari services, lalu menyimpan perubahan di browser
(`src/lib/admin/use-crud-store.ts`). Bagian itu juga diganti pemanggilan API di Fase 11.
