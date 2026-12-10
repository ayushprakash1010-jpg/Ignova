import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About Us",
  description:
    "50+ years connecting shop floor realities to boardroom strategy. IGNOVA Consulting brings industrial depth to talent and capability decisions across manufacturing, automotive, financial services, technology, and healthcare.",
  path: "/about",
});

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

