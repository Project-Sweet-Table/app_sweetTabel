import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Crimson_Pro,
  PT_Sans,
  Spline_Sans_Mono,
} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const crimsonPro = Crimson_Pro({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-headline",
});

const ptSans = PT_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-body",
});

const splineMono = Spline_Sans_Mono({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "SweetTable — Artisan Bakery & Coffee",
  description:
    "Pemesanan kopi, pastry, dan dessert artisan SweetTable langsung dari meja Anda.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${crimsonPro.variable} ${ptSans.variable} ${splineMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}