import { Badge } from "@/components/ui/badge";
import { STATUS_KELOLA } from "@/lib/config/status-kelola";
import type { StatusKelola } from "@/types/sistem";

/** Badge status kelola sistem: selalu label + ikon + warna (aturan rancangan). */
export function StatusKelolaBadge({
  status,
  className,
}: {
  status: StatusKelola;
  className?: string;
}) {
  const s = STATUS_KELOLA[status];
  const Icon = s.icon;
  return (
    <Badge variant={s.badge} className={className}>
      <Icon data-icon="inline-start" aria-hidden /> {s.label}
    </Badge>
  );
}
