import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";

import { Geist } from "next/font/google";

import { CartProvider } from "../context/CartContext";
import Navbar from "../components/Navbar";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

export const metadata = {
  title: "Tienda iKON",
  description: "Tienda iKON - Tu tienda virtual de confianza.",
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/logo192.png",
  },
};

export const viewport = {
  themeColor: "#dc3545",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={geist.variable} data-scroll-behavior="smooth">
      <body>
        <CartProvider>
          <Navbar />
          <main className="site-main">{children}</main>
          <footer className="site-footer">
            <div className="container-tienda">© 2026 Tienda iKON</div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
