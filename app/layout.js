import { Rajdhani, Inter } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

const display = Rajdhani({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

export const metadata = {
  title: "JMC Repuestos y Suministros · Catálogo de cascos y accesorios",
  description:
    "Catálogo de cascos, guantes, rodilleras y candados para motociclistas — JMC Repuestos y Suministros.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body
        className={`${display.variable} ${body.variable} font-body bg-asphalt text-ink antialiased`}
      >
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
