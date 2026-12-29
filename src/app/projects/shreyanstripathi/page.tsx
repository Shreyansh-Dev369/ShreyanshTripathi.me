import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/data/projects";
import { CaseStudyShell } from "@/components/projects/case-study-shell";

const project = getProjectBySlug("shreyanstripathi");

export const metadata: Metadata = {
  title: project?.title ?? "ShreyanshTripathi.me",
  description:
    project?.shortDescription ??
    "Design system, Next.js architecture, and engineering philosophy behind ShreyanshTripathi.me.",
  alternates: { canonical: "/projects/shreyanstripathi" },
  openGraph: {
    title: `${project?.title ?? "ShreyanshTripathi.me"} — Case Study`,
    description:
      project?.shortDescription ??
      "Design system, Next.js architecture, and engineering philosophy behind ShreyanshTripathi.me.",
    url: "https://shreyanshtripathi.me/projects/shreyanstripathi",
  },
  twitter: {
    card: "summary_large_image",
    title: `${project?.title ?? "ShreyanshTripathi.me"} — Case Study`,
    description:
      project?.shortDescription ??
      "Design system, Next.js architecture, and engineering philosophy behind ShreyanshTripathi.me.",
  },
};

export default function PortfolioCaseStudyPage() {
  if (!project) notFound();
  return <CaseStudyShell project={project} />;
}
