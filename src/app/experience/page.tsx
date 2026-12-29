import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { Header } from "@/components/layout/header";
import { SiteFooter } from "@/components/layout/site-footer";
import { InternshipTimeline } from "@/components/experience/internship-timeline";
import { metricsMartExperience } from "@/data/experience";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: `${metricsMartExperience.company} — Experience Case Study`,
  description: `Detailed internship case study covering ${metricsMartExperience.company} (${metricsMartExperience.duration}), ${metricsMartExperience.position}, systems contributed to, technologies, challenges, and engineering takeaways.`,
  alternates: { canonical: "/experience" },
  openGraph: {
    title: `${metricsMartExperience.company} — Experience Case Study`,
    description: `${metricsMartExperience.position} (${metricsMartExperience.duration}), ${metricsMartExperience.location}.`,
    url: "https://shreyanshtripathi.me/experience",
  },
  twitter: {
    card: "summary_large_image",
    title: `${metricsMartExperience.company} — Experience Case Study`,
    description: `${metricsMartExperience.position} (${metricsMartExperience.duration}).`,
  },
};

const tocItems = [
  { id: "introduction", index: "01", label: "Company & Role" },
  { id: "timeline", index: "02", label: "Internship Timeline" },
  { id: "responsibilities", index: "03", label: "Responsibilities" },
  { id: "systems", index: "04", label: "Engineering Work & Systems" },
  { id: "technologies", index: "05", label: "Technologies & Tools" },
  { id: "challenges", index: "06", label: "Challenges & Problem-Solving" },
  { id: "takeaways", index: "07", label: "Key Takeaways" },
] as const;

export default function ExperiencePage() {
  const exp = metricsMartExperience;

  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="outline-none">
        {/* Deep carbon-ink masthead */}
        <section
          aria-labelledby="experience-page-title"
          className="surface-dark relative overflow-x-clip border-b border-rule-dark bg-contrast text-contrast-ink"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 right-0 font-display text-[clamp(8rem,20vw,20rem)] leading-none font-bold tracking-[-0.06em] text-contrast-ink/[0.03] select-none"
          >
            MM
          </span>

          <div className="editorial-container relative px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule-dark pb-5">
              <Link
                href="/#experience"
                className="inline-flex min-h-[38px] items-center gap-2 font-mono text-xs tracking-[0.05em] text-ink-on-dark-muted uppercase transition-colors hover:text-accent"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Experience</span>
              </Link>

              <span className="font-mono text-[11px] tracking-[0.06em] text-contrast-ink/65 uppercase tabular-nums">
                Career Monograph // {exp.durationCompact}
              </span>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="min-w-0 lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center border border-accent bg-accent px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.06em] text-accent-ink uppercase">
                    Internship Case Study
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.05em] text-ink-on-dark-muted uppercase">
                    <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {exp.location}
                  </span>
                </div>

                <h1
                  id="experience-page-title"
                  className="mt-5 font-display text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.98] font-bold tracking-[-0.04em] text-contrast-ink"
                >
                  {exp.company}
                </h1>

                <p className="mt-3 font-display text-lg font-medium text-accent sm:text-2xl">
                  {exp.position}
                </p>

                <p className="mt-6 max-w-[62ch] text-base leading-[1.7] text-contrast-ink/85 sm:text-[17px]">
                  {exp.intro}
                </p>
              </div>

              <div className="min-w-0 lg:col-span-4">
                <dl className="divide-y divide-rule-dark border border-contrast-ink/20 bg-contrast-ink/[0.04] px-5 py-2 text-sm">
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="type-meta shrink-0 text-contrast-ink/60">Duration</dt>
                    <dd className="text-right font-medium text-contrast-ink tabular-nums">
                      {exp.duration}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="type-meta shrink-0 text-contrast-ink/60">Role Type</dt>
                    <dd className="text-right text-contrast-ink">{exp.type}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="type-meta shrink-0 text-contrast-ink/60">
                      Work Areas
                    </dt>
                    <dd className="font-mono text-xs text-accent tabular-nums">
                      06 Core Tracks
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3">
                    <dt className="type-meta shrink-0 text-contrast-ink/60">
                      Attribution
                    </dt>
                    <dd className="text-right text-contrast-ink/90">Individual + Team</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Honesty & attribution notice ribbon */}
        <div className="border-b border-rule bg-paper-elevated">
          <div className="editorial-container flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-baseline sm:gap-4 sm:px-8 lg:px-12">
            <span className="type-meta shrink-0 text-ink">Accuracy Note:</span>
            <p className="text-sm leading-relaxed text-ink-muted">
              {exp.attributionNote}
            </p>
          </div>
        </div>

        {/* Main editorial monograph body + sticky jump rail */}
        <div className="bg-paper">
          <div className="editorial-container grid grid-cols-1 gap-12 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-12 lg:gap-x-10 lg:px-12 lg:py-20">
            {/* Sticky Left Context & Contents Rail */}
            <aside className="lg:col-span-4">
              <div className="space-y-8 lg:sticky lg:top-24">
                <div className="border border-rule bg-paper-elevated p-5">
                  <p className="type-meta border-b border-rule pb-2.5 text-ink-subtle">
                    Internship Summary
                  </p>
                  <dl className="mt-2 divide-y divide-rule text-sm">
                    <div className="flex items-baseline justify-between gap-4 py-2.5">
                      <dt className="type-meta shrink-0 text-ink-subtle">Company</dt>
                      <dd className="text-right font-medium text-ink">{exp.company}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-2.5">
                      <dt className="type-meta shrink-0 text-ink-subtle">Location</dt>
                      <dd className="text-right text-ink">{exp.location}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 py-2.5">
                      <dt className="type-meta shrink-0 text-ink-subtle">Dates</dt>
                      <dd className="font-mono text-xs text-ink tabular-nums">
                        {exp.durationCompact}
                      </dd>
                    </div>
                    <div className="py-2.5">
                      <dt className="type-meta text-ink-subtle">Position</dt>
                      <dd className="mt-1 text-sm font-medium text-ink">
                        {exp.shortPosition}
                      </dd>
                    </div>
                  </dl>
                </div>

                <nav
                  aria-label="Experience case study contents"
                  className="hidden lg:block"
                >
                  <p className="type-meta mb-3 text-ink-subtle">Contents</p>
                  <ol className="divide-y divide-rule border-y border-rule text-sm">
                    {tocItems.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="flex items-baseline gap-3 py-2 text-ink-muted transition-colors hover:text-ink"
                        >
                          <span className="font-mono text-[10px] text-ink-subtle">
                            {item.index}
                          </span>
                          <span>{item.label}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>
            </aside>

            {/* Seven Structured Monograph Sections */}
            <div className="min-w-0 space-y-16 lg:col-span-8">
              {/* 01 Company & Role Introduction */}
              <section
                id="introduction"
                aria-labelledby="heading-introduction"
                className="scroll-mt-24"
              >
                <div className="flex items-baseline gap-3">
                  <span className="type-meta text-ink-subtle">[01]</span>
                  <h2
                    id="heading-introduction"
                    className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-[1.85rem]"
                  >
                    Company &amp; Role Introduction
                  </h2>
                </div>
                <div className="mt-5 max-w-[66ch] space-y-4 text-base leading-[1.72] text-ink-muted">
                  {exp.companyContext.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </section>

              {/* 02 Internship Timeline */}
              <section
                id="timeline"
                aria-labelledby="heading-timeline"
                className="scroll-mt-24 border-t border-rule pt-10"
              >
                <div className="mb-7 flex items-baseline gap-3">
                  <span className="type-meta text-ink-subtle">[02]</span>
                  <h2
                    id="heading-timeline"
                    className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-[1.85rem]"
                  >
                    Internship Timeline
                  </h2>
                </div>
                <InternshipTimeline
                  phases={exp.timeline}
                  note={exp.timelineNote}
                  surface="light"
                />
              </section>

              {/* 03 Responsibilities */}
              <section
                id="responsibilities"
                aria-labelledby="heading-responsibilities"
                className="scroll-mt-24 border-t border-rule pt-10"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-3">
                    <span className="type-meta text-ink-subtle">[03]</span>
                    <h2
                      id="heading-responsibilities"
                      className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-[1.85rem]"
                    >
                      Responsibilities
                    </h2>
                  </div>
                  <span className="type-meta text-ink-subtle">Individual vs. Team</span>
                </div>

                <ul className="mt-6 divide-y divide-rule border-y border-rule">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item.label}
                      className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-5"
                    >
                      <div className="sm:col-span-5">
                        <h3 className="font-medium text-ink">{item.label}</h3>
                        <span
                          className={cn(
                            "mt-1.5 inline-flex border px-2 py-0.5 font-mono text-[10px] tracking-[0.05em] uppercase",
                            item.scope === "Individual"
                              ? "border-ink/30 bg-accent font-semibold text-accent-ink"
                              : "border-rule-strong/30 bg-paper-subtle text-ink-muted",
                          )}
                        >
                          {item.scope}
                        </span>
                      </div>
                      <p className="text-sm leading-[1.68] text-ink-muted sm:col-span-7 sm:text-[15px]">
                        {item.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 04 Engineering Work & Systems Developed */}
              <section
                id="systems"
                aria-labelledby="heading-systems"
                className="scroll-mt-24 border-t border-rule pt-10"
              >
                <div className="flex items-baseline gap-3">
                  <span className="type-meta text-ink-subtle">[04]</span>
                  <h2
                    id="heading-systems"
                    className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-[1.85rem]"
                  >
                    Engineering Work &amp; Systems Developed
                  </h2>
                </div>

                <div className="mt-6 divide-y divide-rule border-y border-rule-strong/30">
                  {exp.systems.map((system) => (
                    <article key={system.index} className="py-7 first:pt-6 last:pb-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-3">
                          <span className="type-meta text-ink-subtle">
                            {system.index}
                          </span>
                          <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
                            {system.area}
                          </h3>
                        </div>
                        <span className="font-mono text-[10px] tracking-[0.05em] text-ink-subtle uppercase">
                          {system.tools.join(" · ")}
                        </span>
                      </div>

                      <p className="mt-3 max-w-[66ch] text-sm leading-[1.68] text-ink-muted sm:text-[15px]">
                        {system.summary}
                      </p>

                      <dl className="mt-4 grid grid-cols-1 gap-4 border-l-2 border-rule-strong/25 pl-4 sm:grid-cols-2">
                        <div>
                          <dt className="type-meta text-ink">My Contribution</dt>
                          <dd className="mt-1 text-sm leading-[1.62] text-ink-muted">
                            {system.individualContribution}
                          </dd>
                        </div>
                        <div>
                          <dt className="type-meta text-ink-subtle">Team Context</dt>
                          <dd className="mt-1 text-sm leading-[1.62] text-ink-muted">
                            {system.teamContext}
                          </dd>
                        </div>
                      </dl>
                    </article>
                  ))}
                </div>
              </section>

              {/* 05 Technologies & Tools */}
              <section
                id="technologies"
                aria-labelledby="heading-technologies"
                className="scroll-mt-24 border-t border-rule pt-10"
              >
                <div className="flex items-baseline gap-3">
                  <span className="type-meta text-ink-subtle">[05]</span>
                  <h2
                    id="heading-technologies"
                    className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-[1.85rem]"
                  >
                    Technologies &amp; Tools
                  </h2>
                </div>

                <dl className="mt-6 divide-y divide-rule border-y border-rule">
                  {exp.toolGroups.map((group) => (
                    <div
                      key={group.label}
                      className="grid grid-cols-1 gap-3 py-4 sm:grid-cols-12 sm:items-baseline"
                    >
                      <dt className="type-meta text-ink-subtle sm:col-span-4">
                        {group.label}
                      </dt>
                      <dd className="sm:col-span-8">
                        <ul className="flex flex-wrap gap-1.5">
                          {group.tools.map((tool) => (
                            <li
                              key={tool}
                              className="border border-rule-strong/25 bg-paper-elevated px-2.5 py-1 font-mono text-[11px] text-ink"
                            >
                              {tool}
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              {/* 06 Challenges & Technical Problem-Solving */}
              <section
                id="challenges"
                aria-labelledby="heading-challenges"
                className="scroll-mt-24 border-t border-rule pt-10"
              >
                <div className="flex items-baseline gap-3">
                  <span className="type-meta text-ink-subtle">[06]</span>
                  <h2
                    id="heading-challenges"
                    className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-[1.85rem]"
                  >
                    Challenges &amp; Technical Problem-Solving
                  </h2>
                </div>

                <div className="mt-6 divide-y divide-rule border-y border-rule">
                  {exp.challenges.map((item) => (
                    <div key={item.index} className="py-6">
                      <div className="flex items-baseline gap-3">
                        <span className="type-meta text-ink-subtle">[{item.index}]</span>
                        <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-ink sm:text-xl">
                          {item.title}
                        </h3>
                      </div>
                      <dl className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div className="bg-paper-subtle/50 p-4">
                          <dt className="type-meta text-ink-subtle">Challenge</dt>
                          <dd className="mt-1.5 text-sm leading-[1.65] text-ink-muted">
                            {item.challenge}
                          </dd>
                        </div>
                        <div className="border border-rule-strong/25 bg-paper-elevated p-4">
                          <dt className="type-meta text-ink">Approach</dt>
                          <dd className="mt-1.5 text-sm leading-[1.65] text-ink">
                            {item.approach}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  ))}
                </div>
              </section>

              {/* 07 Key Takeaways */}
              <section
                id="takeaways"
                aria-labelledby="heading-takeaways"
                className="bg-ruled-paper scroll-mt-24 border-t border-rule-strong pt-10"
              >
                <div className="flex items-baseline gap-3">
                  <span className="type-meta text-ink-subtle">[07]</span>
                  <h2
                    id="heading-takeaways"
                    className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink sm:text-[1.85rem]"
                  >
                    Key Takeaways
                  </h2>
                </div>

                <ol className="mt-6 divide-y divide-rule border-y border-rule">
                  {exp.takeaways.map((point, idx) => (
                    <li
                      key={idx}
                      className="grid grid-cols-[2.25rem_1fr] gap-3 py-4 text-[15px] leading-[1.7] text-ink sm:text-base"
                    >
                      <span className="type-meta pt-1 text-ink-subtle">0{idx + 1}</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          </div>
        </div>

        {/* Bottom navigation rail */}
        <section
          aria-label="Continue exploring"
          className="border-t border-rule bg-paper-subtle/40"
        >
          <div className="editorial-container grid grid-cols-1 divide-y divide-rule px-5 sm:px-8 md:grid-cols-2 md:divide-x md:divide-y-0 lg:px-12">
            <Link
              href="/#work"
              className="group flex flex-col justify-between gap-2 py-8 md:pr-8"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-ink-subtle uppercase">
                <ArrowLeft
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
                <span>Previous · Section 03</span>
              </span>
              <span className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink group-hover:underline">
                Selected Work
              </span>
              <span className="text-sm text-ink-muted">
                ShreyanshTripathi.me, AgeIS-X &amp; NBOS case studies
              </span>
            </Link>

            <Link
              href="/#arsenal"
              className="group flex flex-col justify-between gap-2 py-8 md:items-end md:pl-8 md:text-right"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-ink-subtle uppercase">
                <span>Next · Section 05</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
              <span className="font-display text-2xl font-semibold tracking-[-0.025em] text-ink group-hover:underline">
                Technical Arsenal
              </span>
              <span className="text-sm text-ink-muted">
                Verified skills across ML, backend, frontend &amp; infrastructure
              </span>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
