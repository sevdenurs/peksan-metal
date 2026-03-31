import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: {
    default: "Peksan Metal | Özel Metal İşçiliği ve Pirinç Aksesuar",
    template: "%s | Peksan Metal",
  },
  description:
    "Peksan Metal — el işçiliğiyle üretilen pirinç kapı kolları, dekoratif metal aksesuarlar ve özel tasarım metal ürünler. Zanaatkar kalitesiyle fark yaratın.",
  keywords: [
    "pirinç kapı kolu",
    "metal aksesuar",
    "özel metal işçiliği",
    "dekoratif metal",
    "el yapımı pirinç",
    "kapı kolu üretici",
    "peksan metal",
  ],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "Peksan Metal",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans bg-white text-gray-900 antialiased">
        <Navbar />
        <main className="pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
