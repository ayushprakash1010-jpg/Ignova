import type { Metadata } from "next";
import { COMPANY, SITE_URL } from "@/lib/constants";

export const DEFAULT_OG_IMAGE = {
  url: "/images/og-image-v2.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: `${COMPANY.fullName} — ${COMPANY.tagline}`,
};

export const BRAND_KEYWORDS = [
  "IGNOVA",
  "IGNOVA Consulting",
  "Ignova Consulting",
  "IGNOVA Consulting & Academy",
  "IGNOVA Gurugram",
  "IGNOVA India",
  "IGNOVA Triage",
  "IGNOVA Edge",
  "talent acquisition",
  "talent development",
  "industrial consulting",
  "workforce capability consulting",
  "leadership development",
  "executive search",
  "operational improvement",
];

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

/** Build consistent canonical, OpenGraph, and Twitter metadata for subpages. */
export function createPageMetadata({
  title,
  description,
  path,
  keywords,
}: PageMetadataOptions): Metadata {
  const fullTitle = `${title} | IGNOVA Consulting`;

  return {
    title: {
      absolute: fullTitle,
    },
    description,
    ...(keywords ? { keywords: [...keywords, ...BRAND_KEYWORDS] } : {}),
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: `${SITE_URL}${path}`,
      siteName: COMPANY.fullName,
      images: [DEFAULT_OG_IMAGE],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}
