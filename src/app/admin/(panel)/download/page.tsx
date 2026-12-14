import type { Metadata } from "next";

import { DownloadManager } from "@/features/admin/download/components/download-manager";
import { getDownloadList } from "@/services/download";

export const metadata: Metadata = { title: "Download" };

export default async function AdminDownloadPage() {
  return <DownloadManager initial={await getDownloadList()} />;
}
