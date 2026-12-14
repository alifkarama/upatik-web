/**
 * Global Design Tokens
 * ------------------------------------------------------------------
 * Digunakan untuk nilai-nilai desain yang dipakai di TypeScript.
 * Bukan untuk menggantikan Tailwind CSS.
 *
 * Warna, font, spacing, radius tetap menggunakan Tailwind + CSS Variables
 * (lihat src/app/globals.css). Nilai layout di sini harus sama dengan
 * utility container-page dan section-y di globals.css.
 */

export const DESIGN_TOKENS = {
  layout: {
    container: "1280px",
    navbarHeight: 72,
    footerMinHeight: 320,

    section: {
      mobile: "56px",
      tablet: "72px",
      desktop: "96px",
    },
  },

  borderRadius: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
  },

  animation: {
    fast: 150,
    normal: 250,
    slow: 350,
  },

  zIndex: {
    navbar: 50,
    dropdown: 60,
    sheet: 70,
    modal: 80,
    toast: 90,
  },
} as const;

export type DesignTokens = typeof DESIGN_TOKENS;
