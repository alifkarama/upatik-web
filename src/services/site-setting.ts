import { siteSettingDummy } from "@/data/dummy/site-setting";
import { apiGet } from "@/lib/api/server";
import { USE_DUMMY } from "@/lib/config/api";
import type { SiteSetting } from "@/types/site-setting";

// API: GET /pengaturan.

export async function getSiteSetting(): Promise<SiteSetting> {
  if (!USE_DUMMY) return apiGet<SiteSetting>("/pengaturan");
  return siteSettingDummy;
}
