import { ArrowDown, ArrowUpRight } from "lucide-react";
import { heroDisciplines } from "@/data/about";
import { siteConfig } from "@/data/site";
import { buttonVariants } from "@/components/ui/button";
import { HandAsterisk, SectionIndex } from "@/components/ui/editorial-marks";
import { HeroEntrance } from "@/components/animations/motion-primitives";
import { RotatingRoleWord } from "@/components/animations/rotating-role-word";
import { HeroAmbientCanvas } from "@/components/sections/hero-ambient-canvas";
import { HeroDossier } from "@/components/sections/hero-dossier";
import { cn } from "@/lib/utils";

const roleCycle = [siteConfig.role, ...siteConfig.supportingRoles] as const;

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="bg-paper-grid relative overflow-x-clip border-b border-rule bg-paper"
    >
      {/* Ambient interactive coordinate/node canvas behind the drafting grid */}
      <HeroAmbientCanvas />

      {/* Subtle oversized typographic watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -left-6 font-display text-[clamp(11rem,26vw,26rem)] leading-none font-bold tracking-[-0.06em] text-ink/[0.032] select-none"
      >
        ST
      </span>

      <div className="editorial-container relative px-5 sm:px-8 lg:px-12">
        {/* Top edition metadata line */}
        <div className="flex items-center justify-between gap-4 border-b border-rule py-3.5">
          <span className="type-meta flex items-center gap-2 truncate text-ink-subtle">
            <span
              className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent ring-1 ring-ink/40"
              aria-hidden="true"
            />
            <span className="hidden sm:inline">Monograph // </span>
            {siteConfig.domain}
          </span>
          <div className="flex shrink-0 items-center gap-4">
            <span className="type-meta hidden text-ink-subtle sm:inline">
              {siteConfig.location}
            </span>
            <span className="type-meta text-ink">[ 01 / 07 ]</span>
          </div>
        </div>

        {/* Main asymmetrical editorial composition */}
        <div className="grid grid-cols-1 items-start gap-10 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:grid-cols-12 lg:items-start lg:gap-10 lg:pt-0 lg:pb-16">
          <div className="min-w-0 lg:col-span-7 lg:pt-12 xl:col-span-8 xl:pt-14">
            <HeroEntrance delay={0}>
              <SectionIndex index="01" label={siteConfig.role} className="mb-6 sm:mb-7" />
            </HeroEntrance>

            <HeroEntrance delay={0.05}>
              <div className="flex items-start gap-3">
                <h1 id="hero-heading" className="type-hero text-ink">
                  Shreyansh
                  <br />
                  <span className="highlighter-mark">Tripathi</span>
                </h1>
                <HandAsterisk className="mt-2 hidden h-6 w-6 text-ink/70 sm:block" />
              </div>
            </HeroEntrance>

            {/* Supporting identity strip with crisp vertical role ticker */}
            <HeroEntrance delay={0.1}>
              <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8">
                <span className="btn-specular-accent inline-flex min-h-[28px] items-center border border-ink/25 bg-accent px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.06em] text-accent-ink uppercase">
                  <RotatingRoleWord words={roleCycle} />
                </span>
                <span className="font-mono text-[11px] leading-relaxed tracking-[0.05em] text-ink-muted uppercase sm:text-xs">
                  Python · FastAPI · Next.js · Applied ML
                </span>
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.14}>
              <p className="mt-6 max-w-[54ch] text-lg leading-[1.55] font-normal tracking-[-0.01em] text-ink-muted sm:text-[1.3rem]">
                <span className="text-ink">{siteConfig.positioning}</span>
              </p>
            </HeroEntrance>

            {/* Primary & secondary CTAs */}
            <HeroEntrance delay={0.18}>
              <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10">
                <a
                  href="#work"
                  className={cn(
                    buttonVariants({ variant: "primary", size: "lg" }),
                    "w-full justify-between sm:w-auto sm:justify-center",
                  )}
                >
                  <span>Explore selected work</span>
                  <ArrowDown className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className={cn(
                    buttonVariants({ variant: "secondary", size: "lg" }),
                    "w-full justify-between sm:w-auto sm:justify-center",
                  )}
                >
                  <span>Connect directly</span>
                  <ArrowUpRight
                    className="h-4 w-4"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="#about"
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-1 text-sm font-medium text-ink-muted underline decoration-rule-strong/40 underline-offset-[5px] transition-colors hover:text-ink hover:decoration-ink sm:ml-2"
                >
                  <span>Read about me</span>
                  <ArrowDown
                    className="h-3.5 w-3.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </HeroEntrance>

            {/* Architectural 3-cell hairline bar (mirroring command-center framing) */}
            <HeroEntrance delay={0.22}>
              <div className="mt-9 grid max-w-[580px] grid-cols-3 divide-x divide-rule border border-rule bg-paper-elevated/75 backdrop-blur-xs">
                {[
                  { value: "03", label: "Case Studies" },
                  { value: "06", label: "Intern Tracks" },
                  { value: "05", label: "Tech Layers" },
                ].map((item) => (
                  <div key={item.label} className="px-3.5 py-3 sm:px-5 sm:py-3.5">
                    <p className="font-display text-xl leading-none font-bold tracking-[-0.03em] text-ink tabular-nums sm:text-2xl">
                      {item.value}
                    </p>
                    <p className="mt-1 font-mono text-[9.5px] tracking-[0.06em] text-ink-subtle uppercase sm:text-[10px]">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </HeroEntrance>
          </div>

          {/* Right visual artifact — interactive 3D-tilt Field Pass with barcode */}
          <div className="w-full lg:col-span-5 lg:self-start xl:col-span-4">
            <HeroDossier />
          </div>
        </div>

        {/* Bottom editorial transition rail */}
        <div className="grid grid-cols-1 gap-4 border-t border-rule py-5 sm:grid-cols-3 lg:grid-cols-12 lg:items-center">
          <div className="grid grid-cols-1 gap-3 sm:col-span-3 sm:grid-cols-3 sm:gap-6 lg:col-span-9">
            {heroDisciplines.map((item) => (
              <div key={item.index} className="flex items-baseline gap-3">
                <span className="type-meta text-ink-subtle">{item.index}</span>
                <span className="text-sm font-medium text-ink">{item.label}</span>
              </div>
            ))}
          </div>

          <div className="hidden justify-end lg:col-span-3 lg:flex">
            <a
              href="#about"
              className="group inline-flex min-h-[36px] items-center gap-2 font-mono text-[11px] tracking-[0.06em] text-ink-subtle uppercase transition-colors hover:text-ink"
            >
              <span>Scroll to chapter 02</span>
              <ArrowDown
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
