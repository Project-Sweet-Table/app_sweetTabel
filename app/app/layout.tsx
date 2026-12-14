import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
<<<<<<< HEAD
import "./globals.css";
=======
import "./globals.css"
import CustomerLayout from "./CustomerLayout";;

>>>>>>> c1b542117fb477c969e65c61060ba25f87a122b8

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SweetTable — Artisan Bakery & Coffee",
<<<<<<< HEAD
  description: "Pemesanan kopi, pastry, dan dessert artisan SweetTable langsung dari meja Anda.",
};

=======
  description: "SweetTable Artisan Bakery & Coffee ordering and overview",
};
>>>>>>> c1b542117fb477c969e65c61060ba25f87a122b8
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
<<<<<<< HEAD
        {children}
      </body>
    </html>
  );
}
=======
        <CustomerLayout>{children}</CustomerLayout>
      </body>
    </html>
  );
}
>>>>>>> c1b542117fb477c969e65c61060ba25f87a122b8
