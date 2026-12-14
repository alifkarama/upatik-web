// Bentuk umum respons daftar berhalaman dari API.

export interface Paginated<T> {
  data: T[];
  total: number;
  page: number;
  per_page: number;
  total_pages: number;
}
