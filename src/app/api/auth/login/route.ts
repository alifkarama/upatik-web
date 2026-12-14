import { NextResponse } from "next/server";

import { opsiCookie, teruskan, tolakBilaDummy } from "@/lib/api/bff";
import { TOKEN_COOKIE } from "@/lib/config/api";
import type { User } from "@/types/user";

// Login admin: kirim kredensial ke Laravel, simpan token di cookie httpOnly, kembalikan user saja.
export async function POST(req: Request) {
  const dummy = tolakBilaDummy();
  if (dummy) return dummy;
  const res = await teruskan(req, "/auth/login");
  if (!res.ok) return res;
  const { data } = (await res.json()) as { data: { token: string; user: User } };
  const out = NextResponse.json({ data: data.user });
  out.cookies.set(TOKEN_COOKIE, data.token, opsiCookie(60 * 60 * 24 * 7));
  return out;
}
