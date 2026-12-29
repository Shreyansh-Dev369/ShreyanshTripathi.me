import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { metricsMartExperience } from "@/data/experience";
import { InternshipTimeline } from "@/components/experience/internship-timeline";
import { SystemsAccordion } from "@/components/experience/systems-accordion";
import { CornerReticles } from "@/components/ui/architectural-frame";
import { EditorialReveal } from "@/components/animations/motion-primitives";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ExperienceSection() {
  const exp = metricsMartExperience;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="surface-dark relative scroll-mt-16 overflow-x-clip border-b border-rule-dark bg-contrast text-contrast-ink"
    >
      {/* Subtle architectural drafting watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 right-2 font-display text-[clamp(7rem,18vw,18rem)] leading-none font-bold tracking-[-0.06em] text-contrast-ink/[0.03] select-none"
      >
        2026
      </span>

      <div className="editorial-container relative px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        {/* Section index bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule-dark pb-6">
          <div className="flex items-center gap-3">
            <span className="type-meta border border-accent bg-accent px-2 py-0.5 font-semibold text-accent-ink">
              04
            </span>
            <span className="h-px w-8 bg-contrast-ink/30" aria-hidden="true" />
            <span className="type-meta text-ink-on-dark-muted">
              Experience // Internship
            </span>
          </div>
          <span className="type-meta text-contrast-ink/70 tabular-nums">
            {exp.durationCompact}
          </span>
        </div>

        {/* Masthead split */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-10">
          <EditorialReveal className="min-w-0 lg:col-span-7 xl:col-span-8">
            <h2
              id="experience-heading"
              className="font-display text-[clamp(2.25rem,5vw,4.35rem)] leading-[0.98] font-semibold tracking-[-0.035em] text-contrast-ink"
            >
              {exp.company}
            </h2>

            <p className="mt-3 font-display text-lg leading-[1.3] font-medium text-accent sm:text-xl">
              {exp.position}
            </p>

            <p className="mt-5 max-w-[60ch] text-base leading-[1.7] text-contrast-ink/85 sm:text-[17px]">
              {exp.intro}
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.06} className="min-w-0 lg:col-span-5 xl:col-span-4">
            <div className="relative border border-rule-dark bg-contrast-elevated/70 p-5 sm:p-6">
              <CornerReticles tone="dark" />
              <p className="type-meta border-b border-rule-dark pb-2.5 text-ink-on-dark-muted">
                Role Record
              </p>
              <dl className="mt-2 divide-y divide-rule-dark text-sm">
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="type-meta shrink-0 text-contrast-ink/60">Duration</dt>
                  <dd className="text-right font-medium text-contrast-ink tabular-nums">
                    {exp.duration}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="type-meta shrink-0 text-contrast-ink/60">Location</dt>
                  <dd className="inline-flex items-center gap-1.5 text-right font-medium text-contrast-ink">
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-accent"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{exp.location}</span>
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="type-meta shrink-0 text-contrast-ink/60">Track</dt>
                  <dd className="text-right text-contrast-ink/90">
                    AI/ML &amp; Full-Stack
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="type-meta shrink-0 text-contrast-ink/60">Scope</dt>
                  <dd className="text-right text-contrast-ink/90">
                    Individual + Team Systems
                  </dd>
                </div>
              </dl>
            </div>
          </EditorialReveal>
        </div>

        {/* Interactive 6-panel horizontal accordion keeping ALL system detail scannable */}
        <EditorialReveal delay={0.08} className="mt-12 sm:mt-14">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="type-meta text-ink-on-dark-muted">
              Engineering Work &amp; Systems (Click tabs to inspect)
            </h3>
            <span className="font-mono text-[10px] tracking-[0.06em] text-contrast-ink/60 uppercase">
              06 Interactive Tracks
            </span>
          </div>
          <SystemsAccordion systems={exp.systems} />
        </EditorialReveal>

        {/* Timeline */}
        <EditorialReveal
          delay={0.1}
          className="mt-12 border-t border-rule-dark pt-10 sm:mt-14"
        >
          <InternshipTimeline
            phases={exp.timeline}
            note={exp.timelineNote}
            surface="dark"
            compact
          />
        </EditorialReveal>

        {/* Tools + full case study CTA */}
        <EditorialReveal
          delay={0.12}
          className="mt-10 flex flex-col gap-6 border-t border-rule-dark pt-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="min-w-0">
            <p className="type-meta mb-2.5 text-contrast-ink/60">
              Key Tools &amp; Platforms
            </p>
            <ul className="flex flex-wrap gap-1.5" aria-label="Internship technologies">
              {exp.featuredTools.map((tool) => (
                <li
                  key={tool}
                  className="border border-rule-dark bg-contrast-ink/[0.05] px-2.5 py-1 font-mono text-[11px] tracking-[0.03em] text-contrast-ink/90"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>

          <Link
            href="/experience"
            className={cn(
              buttonVariants({ variant: "accent", size: "lg" }),
              "group w-full shrink-0 justify-between sm:w-auto sm:justify-center",
            )}
          >
            <span>Read full internship case study</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </Link>
        </EditorialReveal>

        <p className="mt-6 max-w-[78ch] border-t border-rule-dark pt-4 text-xs leading-relaxed text-contrast-ink/65">
          {exp.attributionNote}
        </p>
      </div>
    </section>
  );
}
