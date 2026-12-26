import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/config";
import { LanguageProvider } from "@/lib/LanguageContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_CONFIG.title} — ${SITE_CONFIG.subtitle} | ${SITE_CONFIG.brandName}`,
  description: `Ebook pratique de ${SITE_CONFIG.pages} pages FR / ${SITE_CONFIG.pagesEn} pages EN (12 chapitres, ${SITE_CONFIG.diagrams} schémas, glossaire 57 notions) pour concevoir et déployer des agents IA fiables en production. Double piste : sans code & Python.`,
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  openGraph: {
    title: `${SITE_CONFIG.title} — ${SITE_CONFIG.edition}`,
    description: SITE_CONFIG.tagline,
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.brandName,
    locale: "fr_FR",
    type: "website",
    images: [{ url: "/couverture.png", alt: SITE_CONFIG.title }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className="font-sans bg-white text-gray-900">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
