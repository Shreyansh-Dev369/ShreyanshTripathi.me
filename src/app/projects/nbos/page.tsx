import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/data/projects";
import { CaseStudyShell } from "@/components/projects/case-study-shell";

const project = getProjectBySlug("nbos");

export const metadata: Metadata = {
  title: `${project?.title ?? "NBOS"} — Case Study`,
  description:
    project?.shortDescription ??
    "Narayana Business Operating System — modular multi-tenant AI platform case study.",
  alternates: { canonical: "/projects/nbos" },
  openGraph: {
    title: `${project?.title ?? "NBOS"} — Case Study`,
    description:
      project?.shortDescription ??
      "Narayana Business Operating System — modular multi-tenant AI platform case study.",
    url: "https://shreyanshtripathi.me/projects/nbos",
  },
  twitter: {
    card: "summary_large_image",
    title: `${project?.title ?? "NBOS"} — Case Study`,
    description:
      project?.shortDescription ??
      "Narayana Business Operating System — modular multi-tenant AI platform case study.",
  },
};

export default function NbosCaseStudyPage() {
  if (!project) notFound();
  return <CaseStudyShell project={project} />;
}
