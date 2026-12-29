import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { buttonVariants } from "@/components/ui/button";
import { SectionIndex } from "@/components/ui/editorial-marks";
import { EditorialReveal } from "@/components/animations/motion-primitives";
import { ProjectVisual } from "@/components/projects/project-visuals";
import { cn } from "@/lib/utils";
import type { ProjectCaseStudy } from "@/types/portfolio";

export function SelectedWorkSection() {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="relative scroll-mt-16 border-b border-rule bg-paper-subtle/35"
    >
      <div className="editorial-container px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        {/* Section header */}
        <div className="grid grid-cols-1 gap-6 border-b border-rule pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionIndex index="03" label="Selected Work" className="mb-5" />
            <h2 id="work-heading" className="type-section text-ink">
              Three systems, <br />
              <span className="font-medium italic">documented honestly</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="max-w-[44ch] text-sm leading-[1.65] text-ink-muted sm:text-[15px] lg:ml-auto">
              Exactly three featured builds spanning editorial web engineering,
              cybersecurity machine learning, and modular multi-tenant systems.
            </p>
            <p className="type-meta mt-3 text-ink-subtle">[ 03 / 03 Dossiers ]</p>
          </div>
        </div>

        {/* Three asymmetric folder-tab dossiers */}
        <div className="mt-12 space-y-12 sm:mt-16 sm:space-y-16">
          {projects.map((project, idx) => (
            <EditorialReveal key={project.slug} delay={idx * 0.04} y={16}>
              <ProjectDossierCard project={project} />
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectDossierCard({ project }: { project: ProjectCaseStudy }) {
  const isCyber = project.theme === "cyber";
  const isModular = project.theme === "modular";

  const tabClasses = cn(
    "inline-flex items-center gap-3 border border-b-0 px-4 py-2 font-mono text-[11px] font-medium tracking-[0.07em] uppercase",
    isCyber
      ? "border-ink bg-accent text-ink"
      : isModular
        ? "border-ink bg-ink text-paper"
        : "border-ink bg-note text-ink",
  );

  const bodyClasses = cn(
    "group relative grid grid-cols-1 gap-8 border p-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10",
    isCyber
      ? "surface-dark border-ink bg-ink text-paper"
      : isModular
        ? "border-ink bg-paper-subtle text-ink"
        : "border-ink bg-paper-elevated text-ink",
  );

  const visualOrder = isCyber ? "lg:order-1" : "lg:order-2";
  const contentOrder = isCyber ? "lg:order-2" : "lg:order-1";

  return (
    <article aria-labelledby={`project-${project.slug}-title`}>
      {/* Folder-tab index header */}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className={tabClasses}>
          <span>Dossier {project.index}</span>
          <span aria-hidden="true">/</span>
          <span className="truncate">{project.category.split("/")[0]?.trim()}</span>
        </div>
        <span className="pb-2 font-mono text-[11px] tracking-[0.06em] text-ink-subtle uppercase">
          {project.statusLabel}
        </span>
      </div>

      {/* Main dossier frame */}
      <div className={bodyClasses}>
        {/* Copy & metadata column */}
        <div className={cn("min-w-0 lg:col-span-6", contentOrder)}>
          <div className="flex items-baseline gap-4">
            <span
              className={cn(
                "font-display text-5xl leading-none font-bold tracking-[-0.05em] tabular-nums sm:text-6xl",
                isCyber ? "text-accent" : "text-ink/15",
              )}
              aria-hidden="true"
            >
              {project.index}
            </span>
            <div className="min-w-0 flex-1">
              <p
                className={cn(
                  "font-mono text-[11px] tracking-[0.06em] uppercase",
                  isCyber ? "text-ink-on-dark-muted" : "text-ink-subtle",
                )}
              >
                {project.role} · {project.year}
              </p>
              <h3
                id={`project-${project.slug}-title`}
                className={cn(
                  "mt-1 font-display leading-[1.04] font-semibold tracking-[-0.025em] break-words",
                  project.title.length > 14
                    ? "text-[clamp(1.45rem,2.45vw,2.2rem)]"
                    : "type-project",
                  isCyber ? "text-paper" : "text-ink",
                )}
              >
                {project.slug === "shreyanstripathi" ? (
                  <>
                    Shreyansh
                    <wbr />
                    Tripathi
                    <wbr />
                    .me
                  </>
                ) : (
                  project.title
                )}
              </h3>
            </div>
          </div>

          <p
            className={cn(
              "mt-2 text-sm font-medium",
              isCyber ? "text-ink-on-dark-muted" : "text-ink-muted",
            )}
          >
            {project.fullName}
          </p>

          <p
            className={cn(
              "mt-5 max-w-[54ch] text-[15px] leading-[1.68] sm:text-base",
              isCyber ? "text-paper/85" : "text-ink-muted",
            )}
          >
            {project.shortDescription}
          </p>

          {/* Compact verified tech tags */}
          <ul
            aria-label={`${project.title} technologies`}
            className="mt-6 flex flex-wrap gap-1.5"
          >
            {project.stack.map((tech) => (
              <li
                key={tech}
                className={cn(
                  "border px-2.5 py-1 font-mono text-[11px] tracking-[0.03em]",
                  isCyber
                    ? "border-paper/20 bg-paper/[0.06] text-paper/90"
                    : "border-rule-strong/25 bg-paper text-ink",
                )}
              >
                {tech}
              </li>
            ))}
          </ul>

          {/* Action links */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href={project.href}
              className={cn(
                buttonVariants({
                  variant: isCyber ? "accent" : "primary",
                  size: "md",
                }),
                "group/cta w-full justify-between sm:w-auto sm:justify-center",
              )}
            >
              <span>Read case study</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "inline-flex min-h-[44px] items-center gap-1.5 px-3 text-sm font-medium underline underline-offset-[5px] transition-colors",
                  isCyber
                    ? "text-paper/85 decoration-paper/35 hover:text-accent hover:decoration-accent"
                    : "text-ink-muted decoration-rule-strong/45 hover:text-ink hover:decoration-ink",
                )}
              >
                <span>Live site</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}

            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex min-h-[44px] items-center gap-1.5 px-3 text-sm font-medium underline underline-offset-[5px] transition-colors",
                isCyber
                  ? "text-paper/85 decoration-paper/35 hover:text-accent hover:decoration-accent"
                  : "text-ink-muted decoration-rule-strong/45 hover:text-ink hover:decoration-ink",
              )}
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bespoke CSS/SVG project composition */}
        <div className={cn("min-w-0 lg:col-span-6", visualOrder)}>
          <ProjectVisual slug={project.slug} />
        </div>
      </div>
    </article>
  );
}
