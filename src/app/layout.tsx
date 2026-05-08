import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cremisse | Elegancia que se saborea",
  description: "Tienda de postres premium en lata. Disfruta de la mejor calidad.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
