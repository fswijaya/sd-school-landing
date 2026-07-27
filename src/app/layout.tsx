import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SD Negeri Seruni — Sekolah Dasar Premium & Terpercaya",
  description:
    "SD Negeri Seruni: akreditasi A, Kurikulum Merdeka, guru profesional, fasilitas modern. Daftarkan putra-putri Anda untuk masa depan cerah.",
  keywords: [
    "SD Negeri Seruni",
    "sekolah dasar",
    "PPDB",
    "Kurikulum Merdeka",
    "akreditasi A",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
