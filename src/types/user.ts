// Kontrak data entity User (akun admin). Satu peran di v1; field role disiapkan untuk RBAC nanti.

export type RoleUser = "admin";

export interface User {
  id: number;
  nama: string;
  email: string;
  role: RoleUser;
}
