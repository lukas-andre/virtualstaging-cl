import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AuthFragmentHandler } from "@/components/auth/auth-fragment-handler";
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
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  title: "VirtualStaging.cl | Transforma espacios vacíos en ambientes atractivos con IA",
  description: "Plataforma de staging virtual con inteligencia artificial para profesionales inmobiliarios. Convierte fotos de espacios vacíos en ambientes atractivos en minutos. Prueba gratuita con 10 tokens.",
  keywords: "staging virtual, inteligencia artificial, bienes raíces, decoración, Chile, fotografía inmobiliaria",
  authors: [{ name: "VirtualStaging.cl" }],
  openGraph: {
    title: "VirtualStaging.cl | Staging Virtual con IA",
    description: "Transforma espacios vacíos en ambientes atractivos con inteligencia artificial. Ideal para profesionales inmobiliarios en Chile.",
    url: "https://virtualstaging.cl",
    siteName: "VirtualStaging.cl",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "VirtualStaging.cl - Staging Virtual con IA",
      },
    ],
    locale: "es_CL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VirtualStaging.cl | Staging Virtual con IA",
    description: "Transforma espacios vacíos en ambientes atractivos con inteligencia artificial.",
    images: ["/og-image.jpg"],
  },
  robots: "index, follow",
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthFragmentHandler />
        {children}
      </body>
    </html>
  );
}
