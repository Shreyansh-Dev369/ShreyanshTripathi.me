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
};

export default function PortfolioCaseStudyPage() {
  if (!project) notFound();
  return <CaseStudyShell project={project} />;
}
