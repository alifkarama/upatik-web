import { NextResponse } from "next/server";

import { ambilToken, opsiCookie, teruskan, tolakBilaDummy } from "@/lib/api/bff";
import { TOKEN_COOKIE } from "@/lib/config/api";

// Logout: cabut token di Laravel (bila masih berlaku), lalu hapus cookie.
export async function POST(req: Request) {
  const dummy = tolakBilaDummy();
  if (dummy) return dummy;
  const token = await ambilToken();
  if (token) await teruskan(req, "/auth/logout", token);
  const out = new NextResponse(null, { status: 204 });
  out.cookies.set(TOKEN_COOKIE, "", opsiCookie(0));
  return out;
}
