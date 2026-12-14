// URL dasar situs untuk metadata, sitemap, dan Open Graph.
// Atur lewat variabel lingkungan NEXT_PUBLIC_SITE_URL saat deploy (domain belum diputuskan).
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

// Permohonan layanan memakai form SION yang sudah ada di situs UPA TIK lama (login akun SION).
export const PERMOHONAN_ONLINE_URL = "https://upatik.pnb.ac.id/login-sion";

// Situs induk Politeknik Negeri Bali (tautan di footer).
export const PNB_URL = "https://www.pnb.ac.id";
