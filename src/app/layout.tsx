import React from "react";
import type { Metadata, Viewport } from "next";
import { Inter, Archivo_Black } from "next/font/google";
import "./globals.css";
import { config } from "@/data/config";
import { buildJsonLd, sameAs } from "@/lib/seo";

import FuturisticHeader from "@/components/header/futuristic-header";
import Footer from "@/components/footer/footer";
import Script from "next/script";
import AppOverlays from "@/components/app-overlays";
import { Providers } from "@/components/providers";
import AnimatedBackground from "@/components/animated-background";
import EnhancedBackground from "@/components/enhanced-background";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

/**
 * `metadataBase` is what turns every relative asset below — including the
 * opengraph-image / twitter-image / icon file conventions — into the absolute
 * URLs that crawlers require. Without it Next emits relative paths and no
 * social platform can resolve the preview image.
 */
export const metadata: Metadata = {
  metadataBase: new URL(config.site),
  title: {
    default: config.title,
    template: `%s · ${config.author}`,
  },
  description: config.description.long,
  keywords: config.keywords,
  applicationName: `${config.fullName} · Portafolio`,
  authors: [{ name: config.fullName, url: config.site }],
  creator: config.fullName,
  publisher: config.fullName,
  category: "technology",
  other: {
    "geo.region": "AR-C",
    "geo.placename": "Buenos Aires",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    siteName: `${config.fullName} · Portafolio`,
    title: config.title,
    description: config.description.short,
    url: "/",
    locale: "es_AR",
    alternateLocale: ["en_US"],
    firstName: "Lucas",
    lastName: "Baez",
    username: "LuDeLu",
    // Image, dimensions, type and alt come from src/app/opengraph-image.jpg
    // plus its .alt.txt sidecar — declaring them here would override that.
  },
  twitter: {
    card: "summary_large_image",
    title: config.title,
    description: config.description.short,
    creator: "@TheLuDelu",
    site: "@TheLuDelu",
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
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbfb" },
    { media: "(prefers-color-scheme: dark)", color: "#171123" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={[inter.variable, archivoBlack.variable, "font-display"].join(" ")}
      suppressHydrationWarning
    >
      <head>
        <Script
          defer
          src={process.env.UMAMI_DOMAIN}
          data-website-id={process.env.UMAMI_SITE_ID}
        ></Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()) }}
        />
        {/* rel="me": verificación recíproca de identidad entre perfiles */}
        {sameAs.map((href) => (
          <link key={href} rel="me" href={href} />
        ))}
        <link rel="alternate" type="text/markdown" title="llms.txt" href="/llms.txt" />
        <Analytics />
      </head>
      <body>
        <Providers>
          <EnhancedBackground />
          <AnimatedBackground />
          <FuturisticHeader />
          {children}
          <Footer />
          <AppOverlays />
        </Providers>
      </body>
    </html>
  );
}
