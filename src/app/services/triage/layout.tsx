import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "IGNOVA Triage",
  description:
    "Role-specific capability development, technical learning, and leadership programs designed to improve workplace performance.",
  path: "/services/triage",
});

export default function TriageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
