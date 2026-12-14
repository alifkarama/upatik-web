import type { Metadata } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_URL } from "@/lib/config/site";

import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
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
    <html lang="id" className={`${jakarta.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
