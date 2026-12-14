import Link from "next/link";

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
        const tim = akar.anak.filter((n) => n.anak.length > 0);
        const tunggal = akar.anak.filter((n) => n.anak.length === 0);
        return (
          <div key={akar.id} className="flex flex-col items-center">
            <Orang
              node={akar}
              linkable={linkable}
              className="w-full max-w-xs flex-col border-primary/40 p-5 text-center shadow-md ring-4 ring-secondary"
              avatar="size-16 text-base"
            />
            {akar.anak.length > 0 && <span aria-hidden className="my-2 h-8 w-0.5 bg-border" />}
            <div className="w-full space-y-4">
              {tim.length > 0 && (
                <ul
                  className={cn(
                    "grid items-start gap-4 md:grid-cols-2",
                    tim.length >= 3 && "xl:grid-cols-3",
                  )}
                >
                  {tim.map((n) => (
                    <li key={n.id} className="rounded-2xl border bg-card p-4">
                      <Orang
                        node={n}
                        linkable={linkable}
                        className="border-0 bg-transparent p-0"
                        avatar="size-12 text-sm"
                      />
                      <Anggota daftar={n.anak} linkable={linkable} />
                    </li>
                  ))}
                </ul>
              )}
              {tunggal.length > 0 && (
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {tunggal.map((n) => (
                    <li key={n.id}>
                      <Orang node={n} linkable={linkable} className="h-full p-4" />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Daftar anggota tim (bertingkat bila ada level lebih dalam). */
function Anggota({ daftar, linkable }: { daftar: Node[]; linkable: boolean }) {
  return (
    <ul className="mt-4 space-y-1 border-l-2 border-border pl-3">
      {daftar.map((n) => (
        <li key={n.id}>
          <Orang
            node={n}
            linkable={linkable}
            className="border-0 bg-transparent px-2 py-1.5"
            avatar="size-9 text-xs"
          />
          {n.anak.length > 0 && <Anggota daftar={n.anak} linkable={linkable} />}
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
}: {
  node: Node;
  linkable: boolean;
  className?: string;
  avatar?: string;
}) {
  const isi = (
    <>
      <AvatarPegawai nama={node.nama} foto={node.foto} className={avatar} />
      <span className="min-w-0">
        <span className="block text-sm leading-snug font-semibold">{node.nama}</span>
        <span className="mt-0.5 block text-xs text-muted-foreground">{node.jabatan}</span>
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
