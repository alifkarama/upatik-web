import { siteSettingDummy } from "@/data/dummy/site-setting";
import type { SiteSetting } from "@/types/site-setting";

// TODO Fase 11: ganti dengan GET /api/pengaturan.

export async function getSiteSetting(): Promise<SiteSetting> {
  return siteSettingDummy;
}
