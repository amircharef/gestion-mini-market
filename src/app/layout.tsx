import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: "Gestion Mini-Market — Caisse & stock",
    template: "%s — Gestion Mini-Market",
  },
  description:
    "Système de gestion pour mini-market : caisse, catalogue produits, stock et suivi des ventes.",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Gestion Mini-Market",
    title: "Gestion Mini-Market — Caisse & stock",
    description:
      "Système de gestion pour mini-market : caisse, catalogue produits, stock et suivi des ventes.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${sora.variable} ${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">{children}</body>
    </html>
  );
}
