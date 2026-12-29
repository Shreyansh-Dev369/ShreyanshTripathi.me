"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ProjectCaseStudy } from "@/types/portfolio";
import { buttonVariants } from "@/components/ui/button";
import { CornerReticles } from "@/components/ui/architectural-frame";
import { ProjectVisual } from "@/components/projects/project-visuals";
import { cn } from "@/lib/utils";

type ViewMode = "cards" | "list";

/**
 * Dual-view project showcase: full architectural dossier cards OR dense index table.
 */
export function SelectedWorkShowcase({
  projects,
}: {
  projects: readonly ProjectCaseStudy[];
}) {
  const [view, setView] = useState<ViewMode>("cards");
  const prefersReduced = useReducedMotion();

  return (
    <div>
      {/* Tactile Card / List View Switcher */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-5">
        <div
          role="group"
          aria-label="Switch project display view"
          className="inline-flex items-center rounded-[3px] border border-rule-strong/30 bg-paper-elevated p-0.5"
        >
          {(
            [
              { id: "cards", label: "Dossier Cards", Icon: LayoutGrid },
              { id: "list", label: "Index List", Icon: List },
            ] as const
          ).map(({ id, label, Icon }) => {
            const isActive = view === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setView(id)}
                aria-pressed={isActive}
                className={cn(
                  "relative z-10 inline-flex min-h-[36px] items-center gap-2 rounded-[2px] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.05em] uppercase transition-colors",
                  isActive ? "text-accent-ink" : "text-ink-muted hover:text-ink",
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="work-view-pill"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 32 }
                    }
                    aria-hidden="true"
                    className="btn-specular-accent absolute inset-0 -z-10 rounded-[2px] border border-ink/25 bg-accent"
                  />
                ) : null}
                <Icon
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        <p className="type-meta text-ink-subtle">[ 03 / 03 Verified Dossiers ]</p>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {view === "cards" ? (
          <motion.div
            key="cards"
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-12 sm:space-y-16"
          >
            {projects.map((project) => (
              <ProjectDossierCard key={project.slug} project={project} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative divide-y divide-rule border border-rule bg-paper-elevated"
          >
            <CornerReticles />
            {projects.map((project) => (
              <article
                key={project.slug}
                className="group grid grid-cols-1 gap-4 p-5 transition-colors hover:bg-paper-subtle/60 sm:p-6 lg:grid-cols-12 lg:items-center lg:gap-6"
              >
                <div className="flex items-baseline gap-4 lg:col-span-4">
                  <span className="font-mono text-xs text-ink-subtle tabular-nums">
                    [{project.index}]
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
                      <Link href={project.href} className="hover:underline">
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-ink-muted">
                      {project.category}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 lg:col-span-4">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="border border-rule bg-paper px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-4 lg:col-span-4 lg:justify-end">
                  <span className="font-mono text-[10px] tracking-[0.05em] text-ink-subtle uppercase">
                    {project.statusLabel}
                  </span>
                  <Link
                    href={project.href}
                    className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}
                  >
                    <span>Open</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProjectDossierCard({ project }: { project: ProjectCaseStudy }) {
  const isCyber = project.theme === "cyber";
  const isModular = project.theme === "modular";

  const tabClasses = cn(
    "inline-flex items-center gap-3 border border-b-0 px-4 py-2 font-mono text-[11px] font-medium tracking-[0.07em] uppercase",
    isCyber
      ? "border-ink/40 bg-accent text-accent-ink"
      : isModular
        ? "border-rule-strong/50 bg-contrast text-contrast-ink"
        : "border-rule-strong/40 bg-note text-note-ink",
  );

  const bodyClasses = cn(
    "group relative grid grid-cols-1 gap-8 border p-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-10",
    isCyber
      ? "surface-dark border-rule-dark bg-contrast text-contrast-ink"
      : isModular
        ? "border-rule-strong/35 bg-paper-subtle text-ink"
        : "border-rule-strong/35 bg-paper-elevated text-ink",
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

      {/* Main dossier frame with corner reticles */}
      <div className={bodyClasses}>
        <CornerReticles tone={isCyber ? "accent" : "default"} size="md" />

        {/* Copy & metadata column */}
        <div className={cn("min-w-0 lg:col-span-6", contentOrder)}>
          <div className="flex items-baseline gap-4">
            <span
              className={cn(
                "font-display text-5xl leading-none font-bold tracking-[-0.05em] tabular-nums sm:text-6xl",
                isCyber ? "text-accent" : "text-ink/18",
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
                  isCyber ? "text-contrast-ink" : "text-ink",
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
              isCyber ? "text-contrast-ink/85" : "text-ink-muted",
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
                    ? "border-contrast-ink/20 bg-contrast-ink/[0.06] text-contrast-ink/90"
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
                    ? "text-contrast-ink/85 decoration-contrast-ink/35 hover:text-accent hover:decoration-accent"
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
                  ? "text-contrast-ink/85 decoration-contrast-ink/35 hover:text-accent hover:decoration-accent"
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
