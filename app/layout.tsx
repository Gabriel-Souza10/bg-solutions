import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "BG Solutions | Soluções Digitais de Alto Impacto",
  description:
    "Desenvolvimento de sites, automações e sistemas sob medida para transformar seu negócio na era digital.",
  keywords:
    "desenvolvimento web, sites, automação, whatsapp, sistemas, aplicativos, São Paulo",
  openGraph: {
    title: "BG Solutions | Soluções Digitais",
    description: "Transformamos ideias em resultados digitais reais.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${geist.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
