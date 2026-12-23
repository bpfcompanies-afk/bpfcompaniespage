import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import WhatsAppBtn from "../components/WhatsAppBtn";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";
import { site } from "../config/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "BpfCompanies — De una idea a un producto",
    template: "%s · BpfCompanies",
  },
  description: site.description,
  openGraph: {
    title: "BpfCompanies — De una idea a un producto",
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <Navbar />
        {children}
        <WhatsAppBtn />
        <Footer />
        <ScrollReveal />
      </body>
    </html>
  );
}
