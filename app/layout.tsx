import type { Metadata, Viewport } from "next";
import { Archivo, Playfair_Display } from "next/font/google";
import "./globals.css";

// Archivo: estreita e pesada nos títulos (como a logo do Judô Educação)
// e em largura normal nos textos.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

// Serifada para as frases em destaque.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sensei Breno Paiva | Professor de Judô e Judô Educação",
  description:
    "Breno Paiva, professor de judô, faixa-preta 2º Dan e profissional de Educação Física, responsável pelo Judô Educação.",
};

export const viewport: Viewport = {
  themeColor: "#162a52",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${archivo.variable} ${playfair.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>{children}</body>
    </html>
  );
}
