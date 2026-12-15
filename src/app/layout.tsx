import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import WishlistDrawer from "@/components/WishlistDrawer";
import Footer from "@/components/Footer";
import MagneticButtons from "@/components/MagneticButtons";

export const metadata: Metadata = {
  title: "Air Velocity 01 — Exploded View & Flagship Store",
  description:
    "Scroll-driven exploded-view showcase, sneakers, running shoes, and Run Lab services.",
  icons: {
    icon: "/logo.png"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CartProvider>
          <MagneticButtons />
          <Navbar />
          {children}
          <Footer />
          <CartDrawer />
          <WishlistDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
