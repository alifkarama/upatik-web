// Sanitasi sederhana (allowlist) untuk HTML dari editor rich text admin sebelum ditampilkan.
// API menyimpan HTML apa adanya, jadi tag/atribut berbahaya dibuang di sini: hanya tag format
// dasar yang dipertahankan, atribut selain href/src/alt dihapus, dan URL hanya http(s)/mailto/relatif.

const TAG_BOLEH = new Set([
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "h2",
  "h3",
  "h4",
  "ul",
  "ol",
  "li",
  "a",
  "blockquote",
  "img",
  "hr",
  "div",
  "span",
]);
const BUANG_ISI = /<(script|style|iframe|object|embed|noscript|template)\b[\s\S]*?<\/\1\s*>/gi;

function urlAman(url: string, gambar = false) {
  const u = url.trim().replace(/[\u0000-\u001f\s]+/g, "");
  if (/^(https?:|\/(?!\/)|#)/i.test(u)) return true;
  if (!gambar && /^mailto:/i.test(u)) return true;
  return false;
}

function atribut(sisa: string, tag: string) {
  const hasil: string[] = [];
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*("([^"]*)"|'([^']*)'|([^\s"'>]+))/g;
  for (const m of sisa.matchAll(re)) {
    const k = m[1].toLowerCase();
    const v = m[3] ?? m[4] ?? m[5] ?? "";
    const boleh =
      (tag === "a" && k === "href" && urlAman(v)) ||
      (tag === "img" && k === "src" && urlAman(v, true)) ||
      (tag === "img" && k === "alt");
    if (boleh) hasil.push(`${k}="${v.replace(/"/g, "&quot;")}"`);
  }
  if (tag === "a" && hasil.length) hasil.push('rel="noopener noreferrer"');
  return hasil.length ? ` ${hasil.join(" ")}` : "";
}

export function sanitizeHtml(html: string): string {
  return html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(BUANG_ISI, "")
    .replace(/<\/?([a-zA-Z][a-zA-Z0-9]*)\b([^>]*)>/g, (penuh, t: string, sisa: string) => {
      const tag = t.toLowerCase();
      if (!TAG_BOLEH.has(tag)) return "";
      if (penuh.startsWith("</")) return `</${tag}>`;
      return `<${tag}${atribut(sisa, tag)}>`;
    });
}
