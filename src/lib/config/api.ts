// Sumber data situs. Bawaan: API Laravel. Set NEXT_PUBLIC_USE_DUMMY=true untuk memakai dummy data
// (src/data/dummy) dan login contoh, sehingga situs tetap jalan tanpa backend.
export const USE_DUMMY = process.env.NEXT_PUBLIC_USE_DUMMY === "true";

/** URL dasar API Laravel, dipakai di sisi server Next.js saja (browser lewat /api/* milik Next). */
export const API_URL = (
  process.env.API_URL ??
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:8000/api"
).replace(/\/+$/, "");

/** Nama cookie httpOnly yang menyimpan token Sanctum admin. */
export const TOKEN_COOKIE = "upatik_token";
