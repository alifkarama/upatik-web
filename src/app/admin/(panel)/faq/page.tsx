import type { Metadata } from "next";

import { FaqManager } from "@/features/admin/faq/components/faq-manager";
import { getFaqList } from "@/services/faq";

export const metadata: Metadata = { title: "FAQ" };

export default async function AdminFaqPage() {
  return <FaqManager initial={await getFaqList()} />;
}
