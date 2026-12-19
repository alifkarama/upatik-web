import type { Metadata } from "next";
import { Geist_Mono, Public_Sans, Schibsted_Grotesk } from "next/font/google";
import { SITE_URL } from "@/lib/config/site";

import "./globals.css";

// Judul: Schibsted Grotesk (grotesk tegas ala papan petunjuk). Teks: Public Sans (huruf sipil, mudah dibaca).
const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "UPA TIK Politeknik Negeri Bali",
    template: "%s | UPA TIK PNB",
  },
  description:
    "Profil, katalog sistem informasi, dan pusat unduhan dokumen UPA TIK Politeknik Negeri Bali.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "UPA TIK Politeknik Negeri Bali",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${schibsted.variable} ${publicSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
