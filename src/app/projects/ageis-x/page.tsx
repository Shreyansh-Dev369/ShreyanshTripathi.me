import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/data/projects";
import { CaseStudyShell } from "@/components/projects/case-study-shell";

const project = getProjectBySlug("ageis-x");

export const metadata: Metadata = {
  title: `${project?.title ?? "AgeIS-X"} — Case Study`,
  description:
    project?.shortDescription ??
    "AI-assisted cybersecurity and phishing detection platform case study.",
  alternates: { canonical: "/projects/ageis-x" },
  openGraph: {
    title: `${project?.title ?? "AgeIS-X"} — Case Study`,
    description:
      project?.shortDescription ??
      "AI-assisted cybersecurity and phishing detection platform case study.",
    url: "https://shreyanshtripathi.me/projects/ageis-x",
  },
  twitter: {
    card: "summary_large_image",
    title: `${project?.title ?? "AgeIS-X"} — Case Study`,
    description:
      project?.shortDescription ??
      "AI-assisted cybersecurity and phishing detection platform case study.",
  },
};

export default function AgeisXCaseStudyPage() {
  if (!project) notFound();
  return <CaseStudyShell project={project} />;
}
