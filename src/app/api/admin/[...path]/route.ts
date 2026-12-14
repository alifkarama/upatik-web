import { NextResponse } from "next/server";

import { ambilToken, teruskan, tolakBilaDummy } from "@/lib/api/bff";

// Semua permintaan panel admin: /api/admin/<path> → Laravel /admin/<path> dengan token dari cookie.
async function handler(req: Request, ctx: RouteContext<"/api/admin/[...path]">) {
  const dummy = tolakBilaDummy();
  if (dummy) return dummy;
  const token = await ambilToken();
  if (!token) return NextResponse.json({ message: "Unauthenticated." }, { status: 401 });
  const { path } = await ctx.params;
  return teruskan(req, `/admin/${path.map(encodeURIComponent).join("/")}`, token);
}

export { handler as GET, handler as POST, handler as PUT, handler as PATCH, handler as DELETE };
