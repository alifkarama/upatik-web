import type { NextConfig } from "next";

// Halaman profil lama digabung menjadi satu halaman /profil dengan anchor.
const PROFIL_LAMA: Record<string, string> = {
  "visi-misi": "visi-misi",
  tupoksi: "tupoksi",
  "struktur-organisasi": "struktur-organisasi",
  pegawai: "pegawai",
  "maklumat-pelayanan": "maklumat-pelayanan",
};

const nextConfig: NextConfig = {
  async redirects() {
    return Object.entries(PROFIL_LAMA).map(([lama, anchor]) => ({
      source: `/profil/${lama}`,
      destination: `/profil#${anchor}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
