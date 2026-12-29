import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  aboutLead,
  aboutParagraphs,
  aboutSnapshot,
  engineeringPrinciples,
} from "@/data/about";
import { siteConfig } from "@/data/site";
import { SectionIndex } from "@/components/ui/editorial-marks";
import {
  ConcentricLFrames,
  CornerReticles,
} from "@/components/ui/architectural-frame";
import { EditorialReveal } from "@/components/animations/motion-primitives";
import { IsometricStackSvg } from "@/components/sections/isometric-stack-svg";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-16 overflow-x-clip border-b border-rule bg-paper"
    >
      <ConcentricLFrames className="absolute top-6 right-5 hidden lg:block xl:right-12" />

      <div className="editorial-container relative px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-10">
          {/* Left sticky editorial rail */}
          <div className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-24">
              <div>
                <SectionIndex index="02" label="About Me" className="mb-5" />

                <h2
                  id="about-heading"
                  className="font-display text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-ink"
                >
                  <span className="text-ink-muted">Building with</span>
                  <br />
                  <span className="font-semibold text-ink italic">clear intent.</span>
                </h2>

                <p className="type-hand mt-3 text-ink-muted" aria-hidden="true">
                  less hype — more working systems
                </p>
              </div>

              {/* Verified snapshot inset with corner reticles */}
              <div className="relative border border-rule bg-paper-elevated p-5">
                <CornerReticles />
                <p className="type-meta border-b border-rule pb-2.5 text-ink-subtle">
                  Profile Notes
                </p>
                <dl className="mt-2 divide-y divide-rule">
                  {aboutSnapshot.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-baseline justify-between gap-4 py-2.5 text-sm"
                    >
                      <dt className="type-meta shrink-0 text-ink-subtle">{row.label}</dt>
                      <dd className="text-right font-medium text-ink">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Interactive Exploded Isometric Stack Diagram */}
              <IsometricStackSvg />
            </div>
          </div>

          {/* Right narrative & principles column */}
          <div className="min-w-0 lg:col-span-8 lg:pr-12 xl:pr-24">
            <EditorialReveal>
              <p className="max-w-[44ch] font-display text-[1.45rem] leading-[1.35] font-medium tracking-[-0.02em] text-ink sm:text-[1.85rem] lg:text-[2rem]">
                {aboutLead}
              </p>

              <div className="mt-7 max-w-[64ch] space-y-5 text-base leading-[1.72] text-ink-muted sm:text-[17px]">
                {aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </EditorialReveal>

            {/* Engineering philosophy — ruled monograph list */}
            <EditorialReveal delay={0.08} className="mt-12 sm:mt-14">
              <div className="bg-ruled-paper border-t border-rule-strong/60 pt-6">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="type-meta text-ink">How I approach engineering</h3>
                  <span className="type-meta text-ink-subtle">03 Principles</span>
                </div>

                <ol className="divide-y divide-rule border-y border-rule">
                  {engineeringPrinciples.map((principle) => (
                    <li
                      key={principle.index}
                      className="group grid grid-cols-1 gap-2 py-5 transition-colors hover:bg-paper-elevated/45 sm:grid-cols-[3.5rem_1fr] sm:gap-4 sm:px-3 sm:py-6"
                    >
                      <span className="type-meta pt-1 text-ink-subtle transition-colors group-hover:text-ink">
                        [{principle.index}]
                      </span>
                      <div>
                        <h4 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
                          {principle.title}
                        </h4>
                        <p className="mt-2 max-w-[58ch] text-sm leading-[1.65] text-ink-muted sm:text-[15px]">
                          {principle.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </EditorialReveal>

            {/* Verified links bar */}
            <EditorialReveal
              delay={0.12}
              className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-2"
            >
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-ink underline decoration-rule-strong/50 underline-offset-[5px] transition-colors hover:decoration-ink"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-ink underline decoration-rule-strong/50 underline-offset-[5px] transition-colors hover:decoration-ink"
                >
                  <span>GitHub</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              </div>
              <Link
                href="/about"
                className="group inline-flex min-h-[40px] items-center gap-1.5 font-mono text-[11px] tracking-[0.06em] text-ink-muted uppercase underline decoration-rule-strong/40 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
              >
                <span>Extended about page</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
