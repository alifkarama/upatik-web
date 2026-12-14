/** Galat dari API Laravel. `errors` berisi galat validasi per field (status 422). */
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public errors: Record<string, string[]> = {},
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/** Ubah respons gagal menjadi ApiError dengan pesan berbahasa Indonesia bila memungkinkan. */
export async function galatDariRespons(res: Response): Promise<ApiError> {
  let body: { message?: string; errors?: Record<string, string[]> } = {};
  try {
    body = await res.json();
  } catch {
    // respons bukan JSON
  }
  const pesan =
    res.status === 401
      ? "Sesi berakhir. Silakan masuk lagi."
      : res.status === 404
        ? "Data tidak ditemukan."
        : res.status === 429
          ? "Terlalu banyak percobaan. Coba lagi sebentar lagi."
          : (body.message ?? `Permintaan gagal (${res.status}).`);
  return new ApiError(pesan, res.status, body.errors ?? {});
}
