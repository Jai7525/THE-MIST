import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import { SmoothScrollProvider } from "@/context/SmoothScrollContext";
import { Header } from "@/components/layout/Header";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { WishlistDrawer } from "@/components/layout/WishlistDrawer";
import { FooterSection } from "@/components/layout/FooterSection";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "THE MIST — Digital Luxury Fashion Showroom",
  description:
    "THE MIST single-page digital fashion showroom featuring a CSS 3D garment ring, interactive collection walls, and focused garment inspection.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="bg-porcelain text-obsidian font-sans antialiased selection:bg-oxblood selection:text-porcelain">
        <CartProvider>
          <SmoothScrollProvider>
            <Header />
            <MobileMenu />
            <SearchOverlay />
            <WishlistDrawer />
            <CartDrawer />
            {children}
            <FooterSection />
          </SmoothScrollProvider>
        </CartProvider>
      </body>
    </html>
  );
}
