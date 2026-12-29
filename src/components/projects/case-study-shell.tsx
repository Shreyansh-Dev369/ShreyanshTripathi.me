import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ImplementationStatus, ProjectCaseStudy } from "@/types/portfolio";
import { getAdjacentProjects, projects } from "@/data/projects";
import { Header } from "@/components/layout/header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ProjectVisual } from "@/components/projects/project-visuals";
import { ProjectArchitectureDiagram } from "@/components/projects/architecture-diagrams";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STATUS_BADGE: Record<ImplementationStatus, { label: string; className: string }> = {
  implemented: {
    label: "Implemented",
    className: "border-status-ok/40 bg-status-ok/10 text-status-ok",
  },
  partial: {
    label: "Partial / In Dev",
    className: "border-status-warn/45 bg-status-warn/10 text-status-warn",
  },
  planned: {
    label: "Planned",
    className: "border-dashed border-ink/40 bg-paper-subtle text-ink-subtle",
  },
};

export function CaseStudyShell({ project }: { project: ProjectCaseStudy }) {
  const { previous, next } = getAdjacentProjects(project.slug);
  const isCyber = project.theme === "cyber";
  const isModular = project.theme === "modular";

  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="outline-none">
        {/* Top themed project header */}
        <section
          aria-labelledby="case-study-title"
          className={cn(
            "border-b border-rule",
            isCyber
              ? "surface-dark bg-contrast text-contrast-ink"
              : isModular
                ? "bg-paper-subtle/75 text-ink"
                : "bg-paper-grid bg-paper text-ink",
          )}
        >
          <div className="editorial-container px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
            {/* Back link + quick project switcher */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-current/15 pb-5">
              <Link
                href="/#work"
                className={cn(
                  "inline-flex min-h-[38px] items-center gap-2 font-mono text-xs tracking-[0.05em] uppercase transition-colors",
                  isCyber
                    ? "text-ink-on-dark-muted hover:text-accent"
                    : "text-ink-muted hover:text-ink",
                )}
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Selected Work</span>
              </Link>

              <nav aria-label="Project switcher" className="flex items-center gap-2">
                {projects.map((item) => {
                  const active = item.slug === project.slug;
                  return (
                    <Link
                      key={item.slug}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "inline-flex min-h-[34px] items-center border px-2.5 font-mono text-[11px] uppercase transition-colors",
                        active
                          ? isCyber
                            ? "border-accent bg-accent text-accent-ink"
                            : "border-ink bg-ink text-paper"
                          : isCyber
                            ? "border-contrast-ink/20 text-contrast-ink/80 hover:border-accent hover:text-accent"
                            : "border-rule-strong/30 text-ink-muted hover:border-ink hover:text-ink",
                      )}
                    >
                      {item.index}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="min-w-0 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={cn(
                      "inline-flex items-center border px-2.5 py-1 font-mono text-[11px] font-medium tracking-[0.06em] uppercase",
                      isCyber
                        ? "border-accent bg-accent font-semibold text-accent-ink"
                        : isModular
                          ? "border-ink bg-ink text-paper"
                          : "border-rule-strong/45 bg-note text-note-ink",
                    )}
                  >
                    Case Study {project.index}
                  </span>
                  <span
                    className={cn(
                      "font-mono text-[11px] tracking-[0.05em] uppercase",
                      isCyber ? "text-ink-on-dark-muted" : "text-ink-subtle",
                    )}
                  >
                    {project.category}
                  </span>
                </div>

                <h1
                  id="case-study-title"
                  className={cn(
                    "mt-5 font-display leading-[0.98] font-bold tracking-[-0.04em] break-words",
                    project.title.length > 14
                      ? "text-[clamp(2rem,4.1vw,3.6rem)]"
                      : "text-[clamp(2.5rem,6vw,5rem)]",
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
                </h1>

                <p
                  className={cn(
                    "mt-3 font-display text-lg font-medium sm:text-xl",
                    isCyber ? "text-accent" : "text-ink-muted",
                  )}
                >
                  {project.fullName}
                </p>

                <p
                  className={cn(
                    "mt-6 max-w-[60ch] text-base leading-[1.68] sm:text-[17px]",
                    isCyber ? "text-contrast-ink/85" : "text-ink-muted",
                  )}
                >
                  {project.overview}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({
                          variant: isCyber ? "accent" : "primary",
                          size: "md",
                        }),
                      )}
                    >
                      <span>Open live site</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}

                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({
                        variant: project.liveUrl
                          ? "secondary"
                          : isCyber
                            ? "accent"
                            : "primary",
                        size: "md",
                      }),
                      isCyber &&
                        project.liveUrl &&
                        "border-contrast-ink/35 text-contrast-ink hover:bg-contrast-ink/10",
                    )}
                  >
                    <span>View GitHub repository</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-5">
                <ProjectVisual slug={project.slug} compact={false} />
              </div>
            </div>

            {/* Key verified facts bar */}
            <dl className="mt-12 grid grid-cols-1 gap-4 border-t border-current/15 pt-7 sm:grid-cols-2 lg:grid-cols-4">
              {project.highlights.map((metric) => (
                <div key={metric.label} className="min-w-0">
                  <dt
                    className={cn(
                      "font-mono text-[10px] tracking-[0.08em] uppercase",
                      isCyber ? "text-ink-on-dark-muted" : "text-ink-subtle",
                    )}
                  >
                    {metric.label}
                  </dt>
                  <dd
                    className={cn(
                      "mt-1 font-display text-2xl font-bold tracking-[-0.03em] tabular-nums sm:text-[1.75rem]",
                      isCyber ? "text-accent" : "text-ink",
                    )}
                  >
                    {metric.value}
                  </dd>
                  <p
                    className={cn(
                      "mt-1 text-xs leading-relaxed",
                      isCyber ? "text-contrast-ink/75" : "text-ink-muted",
                    )}
                  >
                    {metric.context}
                  </p>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Honest repository status ribbon */}
        <div className="border-b border-rule bg-paper-elevated">
          <div className="editorial-container flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-baseline sm:gap-4 sm:px-8 lg:px-12">
            <span className="type-meta shrink-0 text-ink">Status Note:</span>
            <p className="text-sm leading-relaxed text-ink-muted">
              {project.repoStatusNote}
            </p>
          </div>
        </div>

        {/* Main narrative body + sticky metadata/TOC rail */}
        <div className="bg-paper">
          <div className="editorial-container grid grid-cols-1 gap-12 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-12 lg:gap-x-10 lg:px-12 lg:py-20">
            {/* Sticky Left Rail */}
            <aside className="lg:col-span-4">
              <div className="space-y-8 lg:sticky lg:top-24">
                <div className="border border-rule bg-paper-elevated p-5">
                  <p className="type-meta border-b border-rule pb-2.5 text-ink-subtle">
                    Project Context
                  </p>
                  <dl className="mt-2 divide-y divide-rule text-sm">
                    <div className="flex items-baseline justify-between gap-4 py-2.5">
                      <dt className="type-meta shrink-0 text-ink-subtle">Role</dt>
                      <dd className="text-right font-medium text-ink">{project.role}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-2.5">
                      <dt className="type-meta shrink-0 text-ink-subtle">Year</dt>
                      <dd className="font-mono text-xs text-ink tabular-nums">
                        {project.year}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-2.5">
                      <dt className="type-meta shrink-0 text-ink-subtle">Status</dt>
                      <dd className="text-right text-ink">{project.statusLabel}</dd>
                    </div>
                  </dl>
                  <div className="mt-4 border-t border-rule pt-4">
                    <p className="type-meta mb-2.5 text-ink-subtle">Core Stack</p>
                    <ul className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="border border-rule-strong/25 bg-paper px-2 py-0.5 font-mono text-[10px] text-ink"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Jump Index */}
                <nav aria-label="Case study contents" className="hidden lg:block">
                  <p className="type-meta mb-3 text-ink-subtle">Contents</p>
                  <ol className="divide-y divide-rule border-y border-rule text-sm">
                    {project.sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="flex items-baseline gap-3 py-2 text-ink-muted transition-colors hover:text-ink"
                        >
                          <span className="font-mono text-[10px] text-ink-subtle">
                            {section.index}
                          </span>
                          <span className="truncate">{section.title}</span>
                        </a>
                      </li>
                    ))}
                    <li>
                      <a
                        href="#status-matrix"
                        className="flex items-baseline gap-3 py-2 text-ink-muted transition-colors hover:text-ink"
                      >
                        <span className="font-mono text-[10px] text-ink-subtle">++</span>
                        <span>Verification Matrix</span>
                      </a>
                    </li>
                  </ol>
                </nav>
              </div>
            </aside>

            {/* Narrative Sections */}
            <div className="min-w-0 space-y-14 lg:col-span-8">
              {/* Editable SVG Architecture Diagram */}
              <div>
                <p className="type-meta mb-3 text-ink-subtle">System Architecture</p>
                <ProjectArchitectureDiagram slug={project.slug} />
              </div>

              {project.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`heading-${section.id}`}
                  className="scroll-mt-24 border-t border-rule pt-8"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="type-meta text-ink-subtle">[{section.index}]</span>
                    <h2
                      id={`heading-${section.id}`}
                      className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-[1.75rem]"
                    >
                      {section.title}
                    </h2>
                  </div>

                  <div className="mt-4 max-w-[66ch] space-y-4 text-base leading-[1.72] text-ink-muted">
                    {section.paragraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>

                  {section.bullets ? (
                    <ul className="mt-5 max-w-[66ch] divide-y divide-rule border-y border-rule">
                      {section.bullets.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="grid grid-cols-[1.5rem_1fr] gap-3 py-3 text-sm leading-[1.65] text-ink"
                        >
                          <span
                            className="font-mono text-xs text-ink-subtle"
                            aria-hidden="true"
                          >
                            —
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {section.callout ? (
                    <aside className="mt-6 border border-rule-strong/45 bg-note p-5 text-note-ink">
                      <p className="type-meta">{section.callout.label}</p>
                      <p className="mt-2 max-w-[64ch] text-sm leading-[1.65] opacity-90">
                        {section.callout.body}
                      </p>
                    </aside>
                  ) : null}
                </section>
              ))}

              {/* Implementation Status Matrix */}
              <section
                id="status-matrix"
                aria-labelledby="status-matrix-heading"
                className="scroll-mt-24 border-t border-rule-strong pt-8"
              >
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                  <h2
                    id="status-matrix-heading"
                    className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink"
                  >
                    {project.statusMatrixTitle}
                  </h2>
                  <span className="type-meta text-ink-subtle">Verified Scope</span>
                </div>

                <div className="overflow-x-auto border border-rule">
                  <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-rule bg-paper-subtle/70">
                        <th className="px-4 py-3 font-mono text-[10px] tracking-[0.06em] text-ink-subtle uppercase">
                          Area / Module
                        </th>
                        <th className="px-4 py-3 font-mono text-[10px] tracking-[0.06em] text-ink-subtle uppercase">
                          Status
                        </th>
                        <th className="px-4 py-3 font-mono text-[10px] tracking-[0.06em] text-ink-subtle uppercase">
                          Evidence &amp; Notes
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-rule">
                      {project.statusMatrix.map((row) => {
                        const badge = STATUS_BADGE[row.status];
                        return (
                          <tr key={row.name} className="align-top">
                            <td className="px-4 py-3.5">
                              <p className="font-medium text-ink">{row.name}</p>
                              <p className="mt-0.5 text-xs text-ink-subtle">
                                {row.scope}
                              </p>
                            </td>
                            <td className="px-4 py-3.5 whitespace-nowrap">
                              <span
                                className={cn(
                                  "inline-flex border px-2 py-0.5 font-mono text-[10px] tracking-[0.04em] uppercase",
                                  badge.className,
                                )}
                              >
                                {badge.label}
                              </span>
                            </td>
                            <td className="px-4 py-3.5 text-xs leading-relaxed text-ink-muted">
                              {row.note}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Limitations summary */}
              <section
                aria-labelledby="limitations-heading"
                className="border border-rule bg-paper-subtle/45 p-6"
              >
                <h2 id="limitations-heading" className="type-meta mb-4 text-ink">
                  Explicit Limitations &amp; Open Items
                </h2>
                <ul className="space-y-2.5 text-sm leading-relaxed text-ink-muted">
                  {project.limitations.map((item, idx) => (
                    <li key={idx} className="grid grid-cols-[1.25rem_1fr] gap-2">
                      <span className="font-mono text-xs text-ink-subtle">!</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>

        {/* Project-to-project navigation */}
        <section
          aria-label="Adjacent project navigation"
          className="border-t border-rule bg-paper-subtle/40"
        >
          <div className="editorial-container grid grid-cols-1 divide-y divide-rule px-5 sm:px-8 md:grid-cols-2 md:divide-x md:divide-y-0 lg:px-12">
            <Link
              href={previous.href}
              className="group flex flex-col justify-between gap-2 py-8 md:pr-8"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-ink-subtle uppercase">
                <ArrowLeft
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                <span>Previous · {previous.index}</span>
              </span>
              <span className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink group-hover:underline">
                {previous.title}
              </span>
              <span className="text-sm text-ink-muted">{previous.fullName}</span>
            </Link>

            <Link
              href={next.href}
              className="group flex flex-col justify-between gap-2 py-8 md:items-end md:pl-8 md:text-right"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-ink-subtle uppercase">
                <span>Next · {next.index}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
              <span className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink group-hover:underline">
                {next.title}
              </span>
              <span className="text-sm text-ink-muted">{next.fullName}</span>
            </Link>
          </div>
          <div className="border-t border-rule py-5 text-center">
            <Link
              href="/"
              className="inline-flex min-h-[36px] items-center gap-2 font-mono text-xs tracking-[0.06em] text-ink-muted uppercase underline decoration-rule-strong/40 underline-offset-4 hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Return to homepage</span>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
