import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://setda.badungkab.go.id";
const SITE_NAME = "Sekretariat Daerah Kabupaten Badung";
const SITE_DESCRIPTION =
  "Website Resmi Sekretariat Daerah Kabupaten Badung — Pusat informasi layanan publik, berita, pengumuman, transparansi, dan dokumen resmi pemerintah.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1e3a5f",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Setda Badung — Sekretariat Daerah Kabupaten Badung",
    template: "%s | Setda Kabupaten Badung",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Sekretariat Daerah",
    "Kabupaten Badung",
    "Setda Badung",
    "Pemerintah Badung",
    "Bali",
    "layanan publik",
    "transparansi",
    "PPID",
    "berita Badung",
    "pengumuman resmi",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Setda Badung — Sekretariat Daerah Kabupaten Badung",
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/logo-badung.png",
        width: 512,
        height: 512,
        alt: "Logo Kabupaten Badung",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Setda Badung — Sekretariat Daerah Kabupaten Badung",
    description: SITE_DESCRIPTION,
    images: ["/logo-badung.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${plusJakarta.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
