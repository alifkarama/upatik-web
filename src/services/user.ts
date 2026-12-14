import { userDummy } from "@/data/dummy/user";
import { apiGet } from "@/lib/api/server";
import { USE_DUMMY } from "@/lib/config/api";
import type { User } from "@/types/user";

// API: GET /admin/users (token admin dari cookie). Tanpa sesi: daftar kosong.

export async function getUserList(): Promise<User[]> {
  if (!USE_DUMMY) return apiGet<User[]>("/admin/users", undefined, { admin: true }).catch(() => []);
  return userDummy;
}
