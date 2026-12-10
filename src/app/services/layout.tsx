import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Services",
  description:
    "Three capabilities, one partner. IGNOVA Triage for capability development, IGNOVA Edge for talent acquisition, and Project Execution for operational improvement.",
  path: "/services",
});

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

