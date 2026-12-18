import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bouhaic Bilel Mehdi — Développeur Full Stack | Ubisoft",
  description:
    "Portfolio de Bouhaic Bilel Mehdi, Développeur Full Stack & Assistant Développeur CRM chez Ubisoft.",
  openGraph: {
    title: "Bouhaic Bilel Mehdi — Développeur Full Stack",
    description:
      "Portfolio de Bouhaic Bilel Mehdi, Développeur Full Stack & Assistant Développeur CRM chez Ubisoft.",
    type: "website",
    locale: "fr_FR",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="bg-ink text-fg antialiased">{children}</body>
    </html>
  );
}
