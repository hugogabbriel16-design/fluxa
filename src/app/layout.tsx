import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { MARCA } from "@/lib/marca";
import "./globals.css";

const texto = Inter({ subsets: ["latin"], variable: "--fonte-texto" });
const titulo = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--fonte-titulo" });

export const metadata: Metadata = {
  title: `${MARCA.nome} · Fluxo de caixa para pequenos negócios`,
  description: MARCA.frase,
  manifest: "/manifest.webmanifest",
  icons: { icon: MARCA.logo.icone, apple: MARCA.logo.icone },
};

export const viewport: Viewport = { themeColor: MARCA.cores.fundoIcone };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${texto.variable} ${titulo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
