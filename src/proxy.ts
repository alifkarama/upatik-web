import { NextResponse, type NextRequest } from "next/server";

import { TOKEN_COOKIE, USE_DUMMY } from "@/lib/config/api";

// Lindungi /admin: tanpa cookie token diarahkan ke /admin/login. Keabsahan token tetap diperiksa
// Laravel (AdminShell memanggil /api/auth/me; 401 → kembali ke login).
export function proxy(req: NextRequest) {
  if (USE_DUMMY) return NextResponse.next();
  const { pathname } = req.nextUrl;
  if (pathname === "/admin/login") return NextResponse.next();
  if (!req.cookies.get(TOKEN_COOKIE)?.value) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
