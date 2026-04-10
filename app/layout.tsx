import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({ 
  subsets: ["latin"],
  weight: ['400', '500', '600', '800'],
  variable: '--font-plus-jakarta'
});

export const metadata: Metadata = {
  title: "Capacity Studio | Geração de Criativos B2G",
  description: "Ferramenta interna para automação de criativos da Capacity Treinamentos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body className={`${plusJakarta.className} bg-[#0f0f23] text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
