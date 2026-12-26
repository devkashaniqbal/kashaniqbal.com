import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Fraunces, Archivo, Geist_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import CursorHalo from "@/components/CursorHalo";
import CommandPalette from "@/components/CommandPalette";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  // Variable font: an explicit weight list makes Google return kit URLs that Turbopack can't resolve.
  style: ["normal", "italic"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kashaniqbal.com"),
  title: {
    default: "Kashan Iqbal — AI Engineer · Full-Stack Developer",
    template: "%s — Kashan Iqbal",
  },
  description:
    "AI engineer and full-stack developer building AI products, automation systems, and Shopify stores. Projects, digital products, and writing from someone still shipping.",
  applicationName: "Kashan Iqbal",
  category: "technology",
  keywords: [
    "Kashan Iqbal",
    "AI engineer",
    "full-stack developer",
    "automation systems",
    "n8n automation",
    "Shopify development",
    "digital products for developers",
    "AI engineer Pakistan",
  ],
  authors: [{ name: "Kashan Iqbal", url: "https://kashaniqbal.com" }],
  creator: "Kashan Iqbal",
  publisher: "Kashan Iqbal",
  formatDetection: { telephone: false },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://kashaniqbal.com",
    siteName: "Kashan Iqbal",
    title: "Kashan Iqbal — Build. Automate. Scale.",
    description:
      "AI products, automation systems, and digital tools from an engineer who's still shipping.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kashan Iqbal — Build. Automate. Scale.",
    description:
      "AI products, automation systems, and digital tools from an engineer who's still shipping.",
    creator: "@mkashaniqbaldev",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "QbQHej7YKNXjqmMTnwGze-qcLpxLdXepBSOCKNuP3e0",
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0a0b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${archivo.variable} ${geistMono.variable}`}
    >
      <body className="bg-bg text-ink antialiased" suppressHydrationWarning>
        <LenisProvider>
          {children}
          <CursorHalo />
          <CommandPalette />
        </LenisProvider>

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-WNV1CV12ZP"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-WNV1CV12ZP');
          `}
        </Script>
      </body>
    </html>
  );
}
