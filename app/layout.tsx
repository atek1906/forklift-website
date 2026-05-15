import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${site.brand.name} | ${site.brand.tagline}`,
  description: site.brand.description,
  keywords: [
    "sparepart forklift HELI",
    "HELI forklift parts Indonesia",
    "supplier sparepart HELI",
    "sparepart forklift China",
    "filter forklift HELI",
    "hydraulic forklift HELI",
  ],
  openGraph: {
    title: `${site.brand.name} | ${site.brand.tagline}`,
    description: site.brand.description,
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}>
      <body>{children}</body>
    </html>
  );
}
