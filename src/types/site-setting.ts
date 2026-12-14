// Kontrak data SiteSetting (rancangan bagian 8): key-value singleton.

export interface SiteSetting {
  nama_situs: string;
  alamat: string;
  jam_kerja: string;
  whatsapp: string;
  email: string;
  telepon: string;
  /** URL embed Google Maps (src iframe). */
  maps_embed: string;
  instagram_url: string;
  /** Media sosial lain, mis. YouTube, Facebook. */
  media_sosial_lain: { nama: string; url: string }[];
}
