import Link from "next/link";
import { Users } from "lucide-react";

import { AvatarPegawai } from "@/components/common/avatar-pegawai";
import { EmptyState } from "@/components/common/empty-state";
import { cn } from "@/lib/utils";
import type { Pegawai } from "@/types/pegawai";

interface Node extends Pegawai {
  anak: Node[];
}

/** Susun pohon struktur dari parent_id. Pegawai dengan atasan yang tidak ditemukan menjadi akar. */
export function bangunPohon(items: Pegawai[]): Node[] {
  const map = new Map<number, Node>(items.map((p) => [p.id, { ...p, anak: [] }]));
  const akar: Node[] = [];
  for (const node of map.values()) {
    const induk = node.parent_id != null ? map.get(node.parent_id) : undefined;
    if (induk) induk.anak.push(node);
    else akar.push(node);
  }
  const urut = (a: Node, b: Node) => a.urutan - b.urutan;
  const sortRek = (ns: Node[]) => {
    ns.sort(urut);
    ns.forEach((n) => sortRek(n.anak));
  };
  sortRek(akar);
  return akar;
}

/**
 * Struktur organisasi dari data Pegawai (parent_id + level), tanpa geser horizontal:
 * pimpinan di tengah, lalu bawahan langsung sebagai kartu dalam grid yang menyesuaikan
 * lebar layar. Bawahan yang punya anggota tampil sebagai kartu tim berisi daftar anggotanya.
 */
export function StrukturChart({
  items,
  linkable = true,
}: {
  items: Pegawai[];
  linkable?: boolean;
}) {
  const pohon = bangunPohon(items);
  if (pohon.length === 0) return <EmptyState title="Struktur belum tersedia" />;
  return (
    <div className="space-y-12">
      {pohon.map((akar) => {
        // Bawahan langsung: tim berketua (punya anggota) lalu divisi tanpa ketua. Bawahan tanpa
        // anggota dengan jabatan sama digabung menjadi satu kartu divisi (mis. Divisi Pengelola Data).
        const tim: Kelompok[] = akar.anak
          .filter((n) => n.anak.length > 0)
          .map((n) => ({
            kunci: `p${n.id}`,
            ketua: n,
            judul: namaDivisi(n.anak),
            anggota: n.anak,
          }));
        const divisi = new Map<string, Node[]>();
        for (const n of akar.anak.filter((a) => a.anak.length === 0)) {
          divisi.set(n.jabatan, [...(divisi.get(n.jabatan) ?? []), n]);
        }
        const tanpaKetua: Kelompok[] = [...divisi].map(([judul, anggota]) => ({
          kunci: `d${anggota[0].id}`,
          judul,
          anggota,
        }));
        const baris = [...potong(tim, 3), ...potong(tanpaKetua, 4)];
        const terakhir = baris.at(-1)?.at(-1)?.kunci;
        return (
          <div key={akar.id}>
            <div className="lg:flex lg:justify-center">
              <Orang
                node={akar}
                linkable={linkable}
                className="w-full flex-col border-primary/40 p-5 text-center shadow-md ring-4 ring-secondary lg:max-w-xs"
                avatar="size-16 text-base"
              />
            </div>
            {baris.length > 0 && (
              // HP: pohon vertikal dengan garis di kiri. Desktop: garis batang + garis bus per baris.
              <div
                className={cn(
                  "relative space-y-4 pt-5 lg:space-y-0 lg:pt-0",
                  "before:absolute before:top-0 before:left-3 before:h-5 before:border-l-2 before:border-[color-mix(in_oklab,var(--primary)_55%,var(--background))] lg:before:hidden",
                )}
              >
                {baris.map((isi, i) => (
                  <BarisStruktur
                    key={isi[0].kunci}
                    isi={isi}
                    lanjut={i < baris.length - 1}
                    terakhirId={terakhir}
                    linkable={linkable}
                  />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/** Nama divisi tim = jabatan yang paling banyak dipakai anggotanya (mis. "Divisi Sistem Informasi"). */
function namaDivisi(anggota: Node[]): string | undefined {
  const hitung = new Map<string, number>();
  for (const a of anggota) hitung.set(a.jabatan, (hitung.get(a.jabatan) ?? 0) + 1);
  return [...hitung].sort((x, y) => y[1] - x[1])[0]?.[0];
}

function potong<T>(arr: T[], n: number): T[][] {
  const hasil: T[][] = [];
  for (let i = 0; i < arr.length; i += n) hasil.push(arr.slice(i, i + n));
  return hasil;
}

/** Satu kartu di bawah pimpinan: tim berketua, atau divisi tanpa ketua (judul = nama divisi). */
interface Kelompok {
  kunci: string;
  ketua?: Node;
  judul?: string;
  anggota: Node[];
}

const GARIS = "border-[color-mix(in_oklab,var(--primary)_55%,var(--background))]";

/** Satu baris bawahan langsung beserta garis penghubungnya. */
function BarisStruktur({
  isi,
  lanjut,
  terakhirId,
  linkable,
}: {
  isi: Kelompok[];
  /** Masih ada baris di bawahnya: garis batang diteruskan ke bawah. */
  lanjut: boolean;
  terakhirId?: string;
  linkable: boolean;
}) {
  const n = isi.length;
  // Jarak dari tepi ke titik tengah kolom pertama/terakhir (gap grid 1.5rem).
  const inset = `calc((100% - ${n - 1} * 1.5rem) / ${2 * n})`;
  return (
    <div
      className="relative space-y-4 lg:grid lg:items-start lg:gap-6 lg:space-y-0 lg:pt-10"
      style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
    >
      {/* Desktop: batang dari atas, bus horizontal, dan lanjutan batang ke baris berikutnya. */}
      <span
        aria-hidden
        className={cn("absolute top-0 left-1/2 hidden h-5 border-l-2 lg:block", GARIS)}
      />
      {n > 1 && (
        <span
          aria-hidden
          className={cn("absolute top-5 hidden border-t-2 lg:block", GARIS)}
          style={{ left: inset, right: inset }}
        />
      )}
      {lanjut && (
        <span
          aria-hidden
          className={cn("absolute top-5 bottom-0 left-1/2 hidden border-l-2 lg:block", GARIS)}
        />
      )}
      {isi.map((k) => (
        <div
          key={k.kunci}
          className={cn(
            "relative pl-8 lg:pl-0",
            // HP: garis vertikal kiri (berhenti di node terakhir) + cabang horizontal.
            "before:absolute before:top-0 before:left-3 before:border-l-2",
            k.kunci === terakhirId ? "before:h-9" : "before:-bottom-4",
            "after:absolute after:top-9 after:left-3 after:w-5 after:border-t-2",
            "before:border-[color-mix(in_oklab,var(--primary)_55%,var(--background))] after:border-[color-mix(in_oklab,var(--primary)_55%,var(--background))]",
            // Desktop: garis turun dari bus ke kartu.
            "lg:before:-top-5 lg:before:bottom-auto lg:before:left-1/2 lg:before:h-5 lg:after:hidden",
          )}
        >
          <div className="relative rounded-2xl border bg-card p-4 shadow-sm">
            {k.judul && (
              <div className="flex items-center gap-3">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Users className="size-5" aria-hidden />
                </span>
                <span className="text-sm leading-snug font-semibold">{k.judul}</span>
              </div>
            )}
            {k.ketua && (
              <Orang
                node={k.ketua}
                linkable={linkable}
                className={cn(
                  "border-0 bg-transparent p-0",
                  k.judul && "mt-4 rounded-none border-t pt-4",
                )}
                avatar="size-12 text-sm"
              />
            )}
            <Anggota daftar={k.anggota} linkable={linkable} judulKelompok={k.judul} />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Daftar anggota tim, bergaris dari ketua ke tiap anggota (bertingkat bila ada level lebih dalam). */
function Anggota({
  daftar,
  linkable,
  judulKelompok,
}: {
  daftar: Node[];
  linkable: boolean;
  /** Nama divisi kartu ini; jabatan anggota yang sama persis tidak diulang di bawah namanya. */
  judulKelompok?: string;
}) {
  return (
    <ul className="mt-3 ml-6 space-y-1">
      {daftar.map((n, i) => (
        <li
          key={n.id}
          className={cn(
            "relative pl-5",
            "before:absolute before:left-0 before:border-l-2",
            // Garis tidak saling tumpang tindih: hanya anggota pertama yang menyambung ke ketua.
            i === 0 ? "before:-top-3" : "before:top-0",
            i === daftar.length - 1 ? (i === 0 ? "before:h-9" : "before:h-6") : "before:-bottom-1",
            "after:absolute after:top-6 after:left-0 after:w-4 after:border-t-2",
            "before:border-[color-mix(in_oklab,var(--primary)_55%,var(--background))] after:border-[color-mix(in_oklab,var(--primary)_55%,var(--background))]",
          )}
        >
          <Orang
            node={n}
            linkable={linkable}
            className="border-0 bg-transparent px-2 py-1.5"
            avatar="size-9 text-xs"
            tanpaJabatan={n.jabatan === judulKelompok}
          />
          {n.anak.length > 0 && (
            <Anggota daftar={n.anak} linkable={linkable} judulKelompok={judulKelompok} />
          )}
        </li>
      ))}
    </ul>
  );
}

function Orang({
  node,
  linkable,
  className,
  avatar = "size-10 text-xs",
  tanpaJabatan = false,
}: {
  node: Node;
  linkable: boolean;
  className?: string;
  avatar?: string;
  tanpaJabatan?: boolean;
}) {
  const isi = (
    <>
      <AvatarPegawai nama={node.nama} foto={node.foto} className={avatar} />
      <span className="min-w-0">
        <span className="block text-sm leading-snug font-semibold">{node.nama}</span>
        {!tanpaJabatan && (
          <span className="mt-0.5 block text-xs text-muted-foreground">{node.jabatan}</span>
        )}
      </span>
    </>
  );
  const kelas = cn(
    "flex items-center gap-3 rounded-xl border bg-card outline-none",
    linkable && "transition-colors hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50",
    className,
  );
  return linkable ? (
    <Link href={`/profil/pegawai/${node.slug}`} className={kelas}>
      {isi}
    </Link>
  ) : (
    <div className={kelas}>{isi}</div>
  );
}
