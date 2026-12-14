// Penghubung (BFF) Next.js → Laravel untuk panel admin. Token Sanctum disimpan di cookie httpOnly,
// jadi tidak pernah terbaca oleh JavaScript di browser. Hanya dipakai oleh route handler di app/api.
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { API_URL, TOKEN_COOKIE, USE_DUMMY } from "@/lib/config/api";

export async function ambilToken() {
  return (await cookies()).get(TOKEN_COOKIE)?.value;
}

export function opsiCookie(maxAge?: number) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    ...(maxAge !== undefined ? { maxAge } : {}),
  };
}

/** Mode dummy tidak memakai route ini. */
export function tolakBilaDummy() {
  return USE_DUMMY
    ? NextResponse.json(
        { message: "Mode dummy aktif (NEXT_PUBLIC_USE_DUMMY=true)." },
        { status: 404 },
      )
    : null;
}

/** Teruskan permintaan ke Laravel apa adanya (method, query, body, content-type) + Bearer token. */
export async function teruskan(req: Request, path: string, token?: string) {
  const asal = new URL(req.url);
  const headers: Record<string, string> = { Accept: "application/json" };
  const tipe = req.headers.get("content-type");
  if (tipe) headers["Content-Type"] = tipe;
  if (token) headers.Authorization = `Bearer ${token}`;
  const adaBody = !["GET", "HEAD"].includes(req.method);
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}${asal.search}`, {
      method: req.method,
      headers,
      body: adaBody ? await req.arrayBuffer() : undefined,
      cache: "no-store",
    });
  } catch {
    return NextResponse.json(
      { message: "Server API tidak dapat dihubungi. Pastikan backend Laravel berjalan." },
      { status: 502 },
    );
  }
  const isi = res.status === 204 ? null : await res.arrayBuffer();
  return new NextResponse(isi, {
    status: res.status,
    headers: { "Content-Type": res.headers.get("content-type") ?? "application/json" },
  });
}
