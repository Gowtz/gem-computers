import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { LenisProvider } from "@/hooks/useLenis";
import { BUSINESS_INFO } from "@/data/storefront";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://gemcomputers.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Gem Computers — Everything Tech. All in One Place.",
    template: "%s | Gem Computers",
  },
  description:
    "Gem Computers in Bengaluru offers laptops, desktop hardware, custom gaming & workstation PC builds, expert repairs, CCTV surveillance, and networking solutions.",
  keywords: [
    "Gem Computers",
    "Gem Computers Bengaluru",
    "laptop sales and repair Bengaluru",
    "custom PC builds",
    "gaming PC builder",
    "computer hardware store",
    "CCTV camera installation",
    "networking routers switches Wi-Fi",
    "IT support and maintenance",
  ],
  authors: [{ name: BUSINESS_INFO.name }],
  creator: BUSINESS_INFO.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: BUSINESS_INFO.name,
    title: "Gem Computers — Everything Tech. All in One Place.",
    description:
      "Laptops, desktop computers, custom PC builds, precision repairs, CCTV surveillance, and networking solutions in Bengaluru.",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Gem Computers — Everything Tech. All in One Place.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gem Computers — Everything Tech. All in One Place.",
    description:
      "Laptops, custom PC builds, repairs, CCTV surveillance, and networking solutions in Bengaluru.",
    images: ["/images/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ComputerStore",
  name: BUSINESS_INFO.name,
  description: BUSINESS_INFO.description,
  url: SITE_URL,
  telephone: "+91-63646-98297",
  image: `${SITE_URL}/images/og-image.png`,
  hasMap: BUSINESS_INFO.googleMapsUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressRegion: "KA",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 12.9689203,
    longitude: 77.5623952,
  },
  openingHours: ["Mo-Sa 09:30-20:00"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-[#161B20] antialiased selection:bg-[#2D74DA]/15 selection:text-[#161B20]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LenisProvider>{children}</LenisProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
