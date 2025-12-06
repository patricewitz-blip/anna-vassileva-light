import type { Metadata } from "next";
import { Questrial, Reenie_Beanie, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Nav font - clean, geometric sans-serif (replacement for Integral CF)
const questrial = Questrial({
  weight: '400',
  subsets: ["latin"],
  variable: "--font-nav",
  display: "swap",
});

// Handwritten font - exactly as specified
const reenieBeanie = Reenie_Beanie({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-handwritten",
  display: "swap",
});

// Serif font - elegant, refined (replacement for Kaisei Tokumin)
const cormorantGaramond = Cormorant_Garamond({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anna Vassileva — Culture & Words",
  description: "Author of Sang Sommeil, exploring where sleep, technology and tenderness collide.",
  keywords: ["Anna Vassileva", "Sang Sommeil", "author", "writer", "dystopian fiction", "sleep", "technology"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${questrial.variable} ${reenieBeanie.variable} ${cormorantGaramond.variable}`}>
      <body className="font-serif">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
