import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "La Correspondencia de Santa | Buzón Postal del Polo Norte",
  description:
    "Envía tu carta navideña directamente al Polo Norte y recibe una postal personalizada de Santa Claus.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="polar-night-bg min-h-screen font-sans text-[#1e1611] antialiased selection:bg-[#6e1118]/15 selection:text-[#6e1118]">
        {children}
      </body>
    </html>
  );
}
