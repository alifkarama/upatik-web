import { userDummy } from "@/data/dummy/user";
import type { User } from "@/types/user";

// TODO Fase 11: ganti dengan GET /api/users (butuh token admin).

export async function getUserList(): Promise<User[]> {
  return userDummy;
}
