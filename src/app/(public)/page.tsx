import { AksesCepat } from "@/features/public/home/components/akses-cepat";
import { Hero } from "@/features/public/home/components/hero";
import { InformasiTerbaru } from "@/features/public/home/components/informasi-terbaru";
import { StatistikRingkas } from "@/features/public/home/components/statistik-ringkas";
import { getDownloadCount } from "@/services/download";
import { getInformasiCount, getInformasiTerbaru } from "@/services/informasi";
import { getPegawaiCount } from "@/services/pegawai";
import { getSistemAksesCepat, getSistemCount } from "@/services/sistem";

export default async function BerandaPage() {
  const [aksesCepat, informasi, sistem, pegawai, dokumen, jumlahInformasi] = await Promise.all([
    getSistemAksesCepat(),
    getInformasiTerbaru(3),
    getSistemCount(),
    getPegawaiCount(),
    getDownloadCount(),
    getInformasiCount(),
  ]);

  return (
    <>
      <Hero />
      <AksesCepat items={aksesCepat} />
      <StatistikRingkas data={{ sistem, pegawai, dokumen, informasi: jumlahInformasi }} />
      <InformasiTerbaru items={informasi} />
    </>
  );
}
