import type { Metadata } from "next";
import { Inter, Playfair_Display, Manrope } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import { COMPANY, SITE_URL } from "@/lib/constants";
import { BRAND_KEYWORDS, DEFAULT_OG_IMAGE } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const DEFAULT_TITLE = `${COMPANY.fullName} | ${COMPANY.tagline.replace(/\.$/, "")}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | IGNOVA Consulting",
  },
  description: COMPANY.description,
  keywords: BRAND_KEYWORDS,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description: COMPANY.description,
    url: SITE_URL,
    siteName: COMPANY.fullName,
    images: [DEFAULT_OG_IMAGE],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: COMPANY.description,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE_URL}/#organization`,
      "name": COMPANY.fullName,
      "alternateName": ["IGNOVA", "Ignova Consulting", "IGNOVA Consulting"],
      "url": SITE_URL,
      "logo": `${SITE_URL}/images/ignova-logo.png`,
      "image": `${SITE_URL}${DEFAULT_OG_IMAGE.url}`,
      "email": COMPANY.email,
      "telephone": COMPANY.phone,
      "areaServed": "IN",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "L14C, Orchard Smartworld, Sector 61",
        "addressLocality": "Gurugram",
        "addressRegion": "Haryana",
        "addressCountry": "IN"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": COMPANY.phone,
        "email": COMPANY.email,
        "contactType": "customer service",
        "areaServed": "IN",
        "availableLanguage": ["English", "Hindi"]
      },
      "description":
        `${COMPANY.description} Connecting shop floor to boardroom.`,
      "knowsAbout": [
        "Workforce Capability Transformation",
        "Strategic Talent Advisory & Search",
        "Industrial Performance Consulting",
        "Lean Manufacturing & Six Sigma",
        "Quality Engineering"
      ]
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      "url": SITE_URL,
      "name": COMPANY.fullName,
      "alternateName": ["IGNOVA", "Ignova Consulting", "IGNOVA Consulting"],
      "inLanguage": "en-IN",
      "publisher": {
        "@id": `${SITE_URL}/#organization`
      }
    }
  ]
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${manrope.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-cream text-charcoal">
        <MotionConfig reducedMotion="user">
          <ScrollProgress />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionConfig>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
