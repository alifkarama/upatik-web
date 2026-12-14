import type { Informasi } from "@/types/informasi";

// DUMMY DATA. Konten berupa HTML dari editor rich text admin.
export const informasiDummy: Informasi[] = [
  {
    id: 1,
    slug: "migrasi-email-kampus-ke-platform-baru",
    judul: "Migrasi Email Kampus ke Platform Baru",
    tipe: "pengumuman",
    thumbnail: null,
    tanggal_publish: "2026-12-08",
    konten:
      "<p>UPA TIK akan memindahkan layanan email kampus ke platform baru untuk meningkatkan kapasitas penyimpanan dan keamanan.</p><h2>Jadwal</h2><ul><li>Tahap 1: akun tendik, 15 Desember 2026</li><li>Tahap 2: akun dosen, 5 Januari 2027</li><li>Tahap 3: akun mahasiswa, 19 Januari 2027</li></ul><p>Email lama tetap dapat diakses selama masa transisi. Panduan lengkap tersedia di halaman <strong>Download</strong>.</p>",
  },
  {
    id: 2,
    slug: "pelatihan-e-learning-untuk-dosen-baru",
    judul: "Pelatihan E-Learning untuk Dosen Baru",
    tipe: "berita",
    thumbnail: null,
    tanggal_publish: "2026-11-28",
    konten:
      "<p>UPA TIK menyelenggarakan pelatihan penggunaan E-Learning bagi 40 dosen baru. Materi meliputi pembuatan kelas, pengelolaan tugas, dan penilaian daring.</p><p>Peserta antusias mencoba fitur kuis dan forum diskusi. Pelatihan lanjutan direncanakan pada semester depan.</p>",
  },
  {
    id: 3,
    slug: "perluasan-jaringan-wifi-gedung-baru",
    judul: "Perluasan Jaringan WiFi di Gedung Baru",
    tipe: "berita",
    thumbnail: null,
    tanggal_publish: "2026-11-15",
    konten:
      "<p>Sebanyak 32 access point baru telah dipasang di gedung perkuliahan baru. Seluruh ruang kelas kini terjangkau WiFi kampus.</p><blockquote>Mahasiswa dapat terhubung menggunakan akun sivitas seperti biasa.</blockquote>",
  },
  {
    id: 4,
    slug: "lisensi-microsoft-365-untuk-mahasiswa",
    judul: "Lisensi Microsoft 365 Kini Tersedia untuk Seluruh Mahasiswa",
    tipe: "pengumuman",
    thumbnail: null,
    tanggal_publish: "2026-11-02",
    konten:
      "<p>Seluruh mahasiswa aktif kini dapat memakai Microsoft 365 dengan akun email kampus. Lisensi mencakup Word, Excel, PowerPoint, Teams, dan OneDrive 1 TB.</p>",
  },
  {
    id: 5,
    slug: "sosialisasi-kebijakan-keamanan-informasi",
    judul: "Sosialisasi Kebijakan Keamanan Informasi",
    tipe: "berita",
    thumbnail: null,
    tanggal_publish: "2026-10-20",
    konten:
      "<p>UPA TIK menggelar sosialisasi kebijakan keamanan informasi bagi pimpinan unit dan jurusan. Fokus utama adalah pengelolaan kata sandi dan pencegahan phishing.</p>",
  },
  {
    id: 6,
    slug: "pembaruan-tampilan-siakad",
    judul: "Pembaruan Tampilan SIAKAD",
    tipe: "pengumuman",
    thumbnail: null,
    tanggal_publish: "2026-10-05",
    konten:
      "<p>SIAKAD kini memiliki tampilan baru yang lebih ramah perangkat seluler. Tidak ada perubahan pada data maupun cara login.</p>",
  },
  {
    id: 7,
    slug: "kunjungan-benchmark-upt-tik",
    judul: "Kunjungan Benchmark ke UPT TIK Perguruan Tinggi Lain",
    tipe: "berita",
    thumbnail: null,
    tanggal_publish: "2026-09-18",
    konten:
      "<p>Tim UPA TIK melakukan studi banding tata kelola layanan TIK. Hasilnya menjadi masukan bagi pengembangan website dan katalog sistem.</p>",
  },
];
