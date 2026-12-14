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
 * Org chart dari data Pegawai (parent_id + level). Desktop: bagan bertingkat;
 * layar kecil: daftar bertingkat yang tetap terbaca.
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
    <div className="overflow-x-auto pb-4">
      <ul className="org-tree min-w-max">
        {pohon.map((n) => (
          <NodeItem key={n.id} node={n} linkable={linkable} />
        ))}
      </ul>
    </div>
  );
}

function NodeItem({ node, linkable }: { node: Node; linkable: boolean }) {
  const isi = (
    <>
      <AvatarPegawai nama={node.nama} foto={node.foto} className="size-12 text-sm" />
      <span className="mt-2 block text-sm leading-snug font-semibold">{node.nama}</span>
      <span className="mt-0.5 block text-xs text-muted-foreground">{node.jabatan}</span>
    </>
  );
  const kelas = cn(
    "flex w-40 flex-col items-center rounded-xl border bg-card p-3 text-center outline-none",
    node.level === 1 && "border-primary/40 bg-secondary",
    linkable &&
      "transition-colors hover:border-primary/50 focus-visible:ring-3 focus-visible:ring-ring/50",
  );
  return (
    <li>
      {linkable ? (
        <Link href={`/profil/pegawai/${node.slug}`} className={kelas}>
          {isi}
        </Link>
      ) : (
        <div className={kelas}>{isi}</div>
      )}
      {node.anak.length > 0 && (
        <ul>
          {node.anak.map((a) => (
            <NodeItem key={a.id} node={a} linkable={linkable} />
          ))}
        </ul>
      )}
    </li>
  );
}
