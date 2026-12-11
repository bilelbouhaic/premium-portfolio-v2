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

const description =
  "Développeur Full Stack TypeScript à Paris : 12'Pile (SaaS de réservation beauté, Next.js, PWA, Android), Boucherie Haddar, Giga Fitness. Aujourd'hui chez Ubisoft.";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-plum-alpha-66.vercel.app"),
  title: "Bouhaic Mehdi — Développeur Full Stack",
  description,
  openGraph: {
    title: "Bouhaic Mehdi — Développeur Full Stack",
    description,
    url: "/",
    siteName: "Bouhaic Mehdi — Portfolio",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bouhaic Mehdi — Développeur Full Stack",
    description,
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
