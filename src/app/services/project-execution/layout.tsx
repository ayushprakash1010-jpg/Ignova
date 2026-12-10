import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Project Execution",
  description:
    "Industrial performance consulting focused on quality, productivity, operational ownership, and sustained improvement.",
  path: "/services/project-execution",
});

export default function ProjectExecutionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
