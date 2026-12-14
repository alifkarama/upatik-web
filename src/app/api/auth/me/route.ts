import { NextResponse } from "next/server";

import { ambilToken, opsiCookie, teruskan, tolakBilaDummy } from "@/lib/api/bff";
import { TOKEN_COOKIE } from "@/lib/config/api";

// Sesi saat ini. Token tidak berlaku lagi → cookie dihapus dan 401.
export async function GET(req: Request) {
  const dummy = tolakBilaDummy();
  if (dummy) return dummy;
  const token = await ambilToken();
  if (!token) return NextResponse.json({ message: "Unauthenticated." }, { status: 401 });
  const res = await teruskan(req, "/auth/me", token);
  if (res.status === 401) res.cookies.set(TOKEN_COOKIE, "", opsiCookie(0));
  return res;
}
