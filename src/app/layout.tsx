import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google"; // Changed fonts
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | Simone Militz",
    default: "Podologia | Simone Militz",
  },
  description: "Referência em cuidados avançados. Tratamento especializado para unha encravada, micose e pés diabéticos. Agende sua consulta!",
  metadataBase: new URL("https://simonemilitzpodologa.com.br"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Podologia | Simone Militz",
    description: "Referência em cuidados avançados. Tratamento especializado para unha encravada, micose e pés diabéticos.",
    url: "https://simonemilitzpodologa.com.br",
    siteName: "Simone Militz Podologia",
    locale: "pt_BR",
    type: "website",
  },
  robots: {
    index: process.env.VERCEL_ENV === "production",
    follow: process.env.VERCEL_ENV === "production",
    googleBot: {
      index: process.env.VERCEL_ENV === "production",
      follow: process.env.VERCEL_ENV === "production",
    },
  },
};

import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${inter.variable} ${outfit.variable} antialiased font-sans`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
