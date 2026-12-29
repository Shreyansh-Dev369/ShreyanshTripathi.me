import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { metricsMartExperience } from "@/data/experience";
import { InternshipTimeline } from "@/components/experience/internship-timeline";
import { EditorialReveal } from "@/components/animations/motion-primitives";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ExperienceSection() {
  const exp = metricsMartExperience;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="surface-dark relative scroll-mt-16 overflow-x-clip border-b border-rule-dark bg-ink text-paper"
    >
      {/* Subtle architectural drafting watermark on carbon band */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 right-2 font-display text-[clamp(7rem,18vw,18rem)] leading-none font-bold tracking-[-0.06em] text-paper/[0.03] select-none"
      >
        2026
      </span>

      <div className="editorial-container relative px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        {/* Dark-surface section index */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule-dark pb-6">
          <div className="flex items-center gap-3">
            <span className="type-meta border border-accent bg-accent px-1.5 py-0.5 text-ink">
              04
            </span>
            <span className="h-px w-8 bg-paper/30" aria-hidden="true" />
            <span className="type-meta text-ink-on-dark-muted">
              Experience // Internship
            </span>
          </div>
          <span className="type-meta text-paper/65 tabular-nums">
            {exp.durationCompact}
          </span>
        </div>

        {/* Masthead split: role introduction + dossier metadata */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-10">
          <EditorialReveal className="min-w-0 lg:col-span-7 xl:col-span-8">
            <h2
              id="experience-heading"
              className="font-display text-[clamp(2.25rem,5vw,4.35rem)] leading-[0.98] font-semibold tracking-[-0.035em] text-paper"
            >
              {exp.company}
            </h2>

            <p className="mt-3 font-display text-lg leading-[1.3] font-medium text-accent sm:text-xl">
              {exp.position}
            </p>

            <p className="mt-5 max-w-[60ch] text-base leading-[1.7] text-paper/85 sm:text-[17px]">
              {exp.intro}
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.06} className="min-w-0 lg:col-span-5 xl:col-span-4">
            <div className="border border-paper/20 bg-paper/[0.035] p-5 sm:p-6">
              <p className="type-meta border-b border-rule-dark pb-2.5 text-ink-on-dark-muted">
                Role Record
              </p>
              <dl className="mt-2 divide-y divide-rule-dark text-sm">
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="type-meta shrink-0 text-paper/60">Duration</dt>
                  <dd className="text-right font-medium text-paper tabular-nums">
                    {exp.duration}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="type-meta shrink-0 text-paper/60">Location</dt>
                  <dd className="inline-flex items-center gap-1.5 text-right font-medium text-paper">
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-accent"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{exp.location}</span>
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="type-meta shrink-0 text-paper/60">Track</dt>
                  <dd className="text-right text-paper/90">AI/ML &amp; Full-Stack</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="type-meta shrink-0 text-paper/60">Scope</dt>
                  <dd className="text-right text-paper/90">Individual + Team Systems</dd>
                </div>
              </dl>
            </div>
          </EditorialReveal>
        </div>

        {/* Horizontal/vertical internship timeline */}
        <EditorialReveal
          delay={0.08}
          className="mt-12 border-t border-rule-dark pt-10 sm:mt-14"
        >
          <InternshipTimeline
            phases={exp.timeline}
            note={exp.timelineNote}
            surface="dark"
            compact
          />
        </EditorialReveal>

        {/* Hairline-ruled matrix of the 6 core engineering work areas */}
        <EditorialReveal delay={0.1} className="mt-12 sm:mt-14">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="type-meta text-ink-on-dark-muted">
              Engineering Work &amp; Systems Contributed To
            </h3>
            <span className="font-mono text-[10px] tracking-[0.06em] text-paper/60 uppercase">
              06 Work Areas
            </span>
          </div>

          <div className="grid grid-cols-1 border-t border-l border-paper/15 sm:grid-cols-2 lg:grid-cols-3">
            {exp.systems.map((system) => (
              <div
                key={system.index}
                className="flex min-w-0 flex-col justify-between border-r border-b border-paper/15 p-5 transition-colors duration-200 hover:bg-paper/[0.03] sm:p-6"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-mono text-[11px] tracking-[0.06em] text-accent">
                      [{system.index}]
                    </span>
                  </div>
                  <h4 className="mt-3 font-display text-lg leading-[1.2] font-semibold tracking-[-0.015em] text-paper">
                    {system.area}
                  </h4>
                  <p className="mt-2 text-sm leading-[1.6] text-ink-on-dark-muted">
                    {system.individualContribution}
                  </p>
                </div>

                <p className="mt-4 border-t border-rule-dark pt-3 font-mono text-[10px] tracking-[0.04em] text-paper/65 uppercase">
                  {system.tools.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </EditorialReveal>

        {/* Verified tools strip + link to detailed /experience case study */}
        <EditorialReveal
          delay={0.12}
          className="mt-10 flex flex-col gap-6 border-t border-rule-dark pt-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="min-w-0">
            <p className="type-meta mb-2.5 text-paper/60">Key Tools &amp; Platforms</p>
            <ul className="flex flex-wrap gap-1.5" aria-label="Internship technologies">
              {exp.featuredTools.map((tool) => (
                <li
                  key={tool}
                  className="border border-paper/20 bg-paper/[0.05] px-2.5 py-1 font-mono text-[11px] tracking-[0.03em] text-paper/90"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/experience"
              className={cn(
                buttonVariants({ variant: "accent", size: "lg" }),
                "group w-full justify-between sm:w-auto sm:justify-center",
              )}
            >
              <span>Read full internship case study</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </div>
        </EditorialReveal>

        <p className="mt-6 max-w-[78ch] border-t border-rule-dark pt-4 text-xs leading-relaxed text-paper/65">
          {exp.attributionNote}
        </p>
      </div>
    </section>
  );
}
