import { AjakanBantuan } from "@/features/public/home/components/ajakan-bantuan";
import { AksesCepat } from "@/features/public/home/components/akses-cepat";
import { Hero } from "@/features/public/home/components/hero";
import { InformasiTerbaru } from "@/features/public/home/components/informasi-terbaru";
import { LayananSorotan } from "@/features/public/home/components/layanan-sorotan";
import { StatistikRingkas } from "@/features/public/home/components/statistik-ringkas";
import { getDownloadCount } from "@/services/download";
import { getInformasiCount, getInformasiTerbaru } from "@/services/informasi";
import { getLayananList } from "@/services/layanan";
import { getPegawaiCount } from "@/services/pegawai";
import { getSistemAksesCepat, getSistemCount } from "@/services/sistem";

export default async function BerandaPage() {
  const [aksesCepat, informasi, layanan, sistem, pegawai, dokumen, jumlahInformasi] =
    await Promise.all([
      getSistemAksesCepat(),
      getInformasiTerbaru(3),
      getLayananList(),
      getSistemCount(),
      getPegawaiCount(),
      getDownloadCount(),
      getInformasiCount(),
    ]);

  return (
    <>
      <Hero sistem={aksesCepat} />
      <StatistikRingkas data={{ sistem, pegawai, dokumen, informasi: jumlahInformasi }} />
      <AksesCepat items={aksesCepat} />
      <LayananSorotan items={layanan.slice(0, 6)} />
      <InformasiTerbaru items={informasi} />
      <AjakanBantuan />
    </>
  );
}
