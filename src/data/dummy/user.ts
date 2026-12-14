import type { User } from "@/types/user";

// DUMMY DATA: akun admin contoh. Login mock menerima email mana pun dari daftar ini.
export const userDummy: User[] = [
  { id: 1, nama: "Admin UPA TIK", email: "admin@contoh.ac.id", role: "admin" },
  { id: 2, nama: "Operator Konten", email: "operator@contoh.ac.id", role: "admin" },
];
