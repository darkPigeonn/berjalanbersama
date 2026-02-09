import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const siteUrl = "https://berjalanbersama.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Berjalan Bersama — Pusat Pertumbuhan & Pemulihan Diri",
    template: "%s | Berjalan Bersama",
  },
  description:
    "Ruang aman untuk berdamai dengan masa lalu dan merancang masa depan melalui pendampingan psikologis profesional. Konseling, Retret, dan Workbook oleh Psikolog Klinis.",
  keywords: [
    "psikolog klinis",
    "konseling online",
    "kesehatan mental",
    "retret pemulihan diri",
    "resiliensi",
    "berjalan bersama",
    "selasar diri",
    "psikologi",
    "self-healing",
    "inner child",
    "workbook psikologi",
    "corporate wellness",
    "Ngawi",
    "Girikerto",
  ],
  authors: [{ name: "Berjalan Bersama" }],
  creator: "Berjalan Bersama",
  publisher: "Berjalan Bersama",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: "Berjalan Bersama",
    title: "Berjalan Bersama — Pusat Pertumbuhan & Pemulihan Diri",
    description:
      "Ruang aman untuk berdamai dengan masa lalu dan merancang masa depan melalui pendampingan psikologis profesional.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Berjalan Bersama — Pusat Pertumbuhan & Pemulihan Diri",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Berjalan Bersama — Pusat Pertumbuhan & Pemulihan Diri",
    description:
      "Ruang aman untuk berdamai dengan masa lalu dan merancang masa depan melalui pendampingan psikologis profesional.",
    images: ["/og-image.jpg"],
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
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${geistSans.variable} antialiased`}>{children}</body>
    </html>
  );
}
