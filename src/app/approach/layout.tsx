import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Our Approach",
  description:
    "The IGNOVA Factor: a four-step methodology — Diagnose, Prioritize, Execute, Sustain — that connects performance gaps to accountable execution and measurable outcomes.",
  path: "/approach",
});

export default function ApproachLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

