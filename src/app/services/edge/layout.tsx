import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "IGNOVA Edge",
  description:
    "Strategic talent advisory and executive search for critical leadership and specialist roles.",
  path: "/services/edge",
});

export default function EdgeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
